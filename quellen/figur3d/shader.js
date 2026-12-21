/* Gemeinsame Shaderteile: Skelett, Zuschnitt der Kleidung, Muster, Zeichentrick-Licht */
export const VERT=`
uniform highp sampler2D uB;uniform float uOut;uniform vec3 uSway;
attribute vec4 ji;attribute vec4 jw;attribute float sway;attribute vec3 body;attribute vec2 uv2x;
varying vec3 vR;varying vec3 vN;varying vec2 vU;varying vec3 vW;varying vec3 vBR;
mat4 bm(float i){int k=int(i+.5);return mat4(texelFetch(uB,ivec2(0,k),0),texelFetch(uB,ivec2(1,k),0),texelFetch(uB,ivec2(2,k),0),texelFetch(uB,ivec2(3,k),0));}
void main(){
  mat4 M=bm(ji.x)*jw.x+bm(ji.y)*jw.y+bm(ji.z)*jw.z+bm(ji.w)*jw.w;
  vec3 p=position;
#ifdef SWAY
  p+=uSway*sway;
#endif
  vR=position;vBR=body;vU=uv;
  vec4 w=M*vec4(p,1.);vec3 n=normalize(mat3(M)*normal);vN=n;
  w=modelMatrix*w;vec3 wn=normalize(mat3(modelMatrix)*n);
  vec4 c=projectionMatrix*viewMatrix*w;
  if(uOut>0.){vec4 c2=projectionMatrix*viewMatrix*(w+vec4(wn*.01,0.));vec2 d=c2.xy/c2.w-c.xy/c.w;float l=length(d);if(l>1e-6)c.xy+=d/l*uOut*min(c.w,3.*uOut+c.w)*min(1.,l*90.);c.z+=.0004*c.w;}
  vN=wn;vW=w.xyz;gl_Position=c;
}`;
/* Zuschnitt: positiver Wert = Stoff vorhanden, Abstand zum Saum in Metern.
   Art 1 Oberteil a=(Saum, Ärmelende, Ausschnitt vorn, halbe Ausschnittbreite) b=(V, Öffnung, Ausschnitt hinten, Träger)
   Art 2 Hose/Rock a=(Bund, Beinende) · Art 3 Socke/Schuh a=(Höhe) */
export const CUT=`
float cut(int k,vec3 p,vec4 a,vec4 b){
  if(k==0)return -1.;
  float x=abs(p.x);
  if(k==1){
    float d=min(x<.16?p.y-a.x:1.,a.y-x);
    bool f=p.z>mix(.035,-.022,smoothstep(1.12,1.25,p.y));
    float ny=f?a.z:b.z,t=x/a.w,h=(1.315-ny);
    float lim=ny+h*(b.x>.5&&f?t:t*t);
    if(p.y>1.1&&x<a.w*1.15)d=min(d,(lim-p.y)*.8);
    if(b.w>0.&&p.y>1.12){d=min(d,b.w-abs(x-.055)+max(0.,.02));d=min(d,.092-x);if(p.y<1.235)d=max(d,min(p.y-a.x,min(.1-x+max(0.,(1.2-p.y))*.3,(f?a.z:b.z)+.02-p.y)));}
    if(b.y>0.&&f)d=min(d,x-b.y-max(0.,p.y-1.12)*.22);
    return d;
  }
  if(k==2)return x>.3?-1.:min(a.x-p.y,p.y-a.y);
  if(k==3)return x>.3?-1.:a.x-p.y;
  return 1.;
}
uniform int uCk[4];uniform vec4 uCa[4];uniform vec4 uCb[4];
void hide(vec3 p){for(int i=0;i<4;i++)if(uCk[i]>0&&cut(uCk[i],p,uCa[i],uCb[i])>.016)discard;}
`;
export const LIGHT=`
uniform vec3 uL;uniform vec3 uGlow;
varying vec3 vR;varying vec3 vN;varying vec2 vU;varying vec3 vW;varying vec3 vBR;
float lit(vec3 n,float sh){return smoothstep(sh-.05,sh+.05,dot(n,uL));}
vec3 shd(vec3 c){float l=dot(c,vec3(.3,.59,.11));return mix(c*vec3(.66,.6,.74),c*vec3(.8,.72,.86),l)+vec3(.012,.008,.022);}
float rim(vec3 n){vec3 v=normalize(cameraPosition-vW);return smoothstep(.62,.8,1.-abs(dot(n,v)))*smoothstep(-.1,.5,dot(n,uL)+.35);}
/* Haaransatz rund um den Kopf, p im Ruhemaß */
float hl(vec3 p){float a=abs(atan(p.x,p.z+.032));float y=mix(1.522,1.492,smoothstep(0.,.75,a));y=mix(y,1.452,smoothstep(.75,1.1,a));y=mix(y,1.41,smoothstep(1.1,1.5,a));y=mix(y,1.372,smoothstep(1.5,1.82,a));return p.y-y;}
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
`;
export const PAT=`
/* Muster auf dem Stoff, c1 Grundfarbe, c2 Zweitfarbe */
vec3 pat(int k,vec2 u,vec3 c1,vec3 c2,float s){
  u*=s;
  if(k==0)return c1;
  if(k==1)return mix(c1,c2,step(.5,fract(u.y*22.)));
  if(k==2){float a=step(.5,fract(u.x*16.)),b=step(.5,fract(u.y*16.));return mix(c1,c2,(a+b)*.5);}
  if(k==3){vec2 q=u*24.;q.x+=.5*floor(q.y);q=fract(q)-.5;return mix(c1,c2,1.-smoothstep(.2,.24,length(q)));}
  if(k==4)return mix(c1,c2,step(.86,fract(u.x*42.)));
  if(k==5){float a=ns(u*20.)+.5*ns(u*42.);return a<.55?c1*.72:a<.8?c1:a<1.02?mix(c1,c2,.55):c2;}
  if(k==6)return mix(c1,c2,smoothstep(.85,1.2,u.y/s));
  if(k==7){vec2 q=u*16.;q.x+=.5*floor(q.y);vec2 f=fract(q)-.5;float a=atan(f.x,f.y),r=length(f);return mix(c1,c2,1.-smoothstep(0.,.03,r-.17-.09*cos(a*5.)));}
  if(k==8){vec2 q=u*16.;q.x+=.5*floor(q.y);vec2 f=(fract(q)-.5)*3.;f.y+=.1;float r=f.x*f.x+f.y*f.y-.5;return mix(c1,c2,1.-smoothstep(-.02,.06,r*r*r-f.x*f.x*f.y*f.y*f.y));}
  if(k==9){vec3 c=mix(c1,c2,smoothstep(.25,.8,ns(u*9.)*.6+ns(u*21.)*.4));vec2 g=floor(u*95.);c+=step(.965,h1(g))*smoothstep(.5,.1,length(fract(u*95.)-.5))*1.2;return c;}
  if(k==10){vec2 q=u*18.;vec2 i=floor(q),f=fract(q);float a=h1(i);float d=a<.35?abs(f.x-.5):a<.7?abs(f.y-.5):min(abs(length(f)-.5),abs(length(f-1.)-.5));return mix(c1,c2*1.15,1.-smoothstep(.05,.09,d));}
  if(k==11){vec2 q=u*26.;vec2 i=floor(q);float m=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=i+vec2(x,y);float r=length(q-g-vec2(h1(g),h1(g+7.)));m=min(m,abs(r-.3)+.12*ns(q*3.));}return mix(c2,c1,smoothstep(.09,.14,m));}
  if(k==12){vec2 q=u*vec2(15.,15.);q=vec2(q.x+q.y,q.x-q.y);return mix(mix(c1,c2,.5*(step(.5,fract(q.x))+step(.5,fract(q.y)))),c2*1.1,step(.94,fract(q.x*1.+.2))*.6);}
  return c1;
}`;
export const SKIN=`uniform vec3 uC;uniform vec3 uHair;uniform vec3 uU;uniform vec3 uNail;uniform float uScalp;
void main(){hide(vBR);vec3 n=normalize(vN);vec3 p=vBR;
  bool sc=p.y>1.33&&hl(p)>0.;
  vec3 c=uC;float s=lit(n,.02);
  if(p.y>1.29&&p.y<1.352&&p.z>-.06)s=min(s,smoothstep(1.352,1.29,p.y)*.0);
  if(sc){if(uScalp<.5){float str=.9+.12*ns(vec2(atan(p.x,p.z)*24.,p.y*9.));c=uHair*str;gl_FragColor=vec4(mix(shd(c),c,s),1.);return;}}
  /* Unterwäsche: immer an */
  float top=min(min(p.y-1.105,1.212-p.y),.1-abs(p.x));top=max(top,(p.y>1.2&&p.y<1.3)?.009-abs(abs(p.x)-.055):-1.);
  float bot=min(.915-p.y,p.y-.79);if(abs(p.x)>.2)bot=-1.;
  float u=max(top,bot);
  if(u>0.){c=u<.007?uU*.82:uU;}
  else{
    if(vU.x>.16&&vU.x<.175&&vU.y>.895||vU.x>.327&&vU.x<.345&&vU.y>.895)c=uNail;
    c=mix(c,c*vec3(1.,.86,.84),.35*smoothstep(.0,.02,.02-abs(p.y-.03))*step(.075,p.z));
  }
  vec3 o=mix(shd(c),c,s)+c*rim(n)*.1;gl_FragColor=vec4(o,1.);}`;
export const FACE=`uniform sampler2D uT;uniform vec3 uC;uniform vec3 uHair;uniform vec3 uBrow;uniform vec3 uEye;uniform vec3 uEye2;uniform vec3 uLip;uniform vec4 uMk;uniform vec3 uMkC;uniform float uScalp;uniform float uFr;uniform float uBlush;uniform float uBeard;uniform float uLash;uniform float uLen;uniform int uMark;uniform float uIris;
void main(){vec2 u=vU;vec4 t=texture2D(uT,u);vec3 c=t.rgb;float a=t.a;float l=dot(c,vec3(.3,.59,.11));
  if(u.x<.5&&u.y<.5){vec3 n=normalize(vN);
    bool hairy=l<.52&&(u.y<.3)&&!(abs(u.x-.25)<.12&&u.y>.2);bool ear=abs(vBR.x)>.0865&&vBR.y<1.436&&vBR.z>-.052;if(!ear&&hl(vBR)>0.&&uScalp<.5){float str=.9+.12*ns(vec2(atan(vBR.x,vBR.z)*24.,vBR.y*9.));c=uHair*str;gl_FragColor=vec4(mix(shd(c),c,lit(n,.0)),1.);return;}
    float s=.65+.35*lit(n,-.25);
    if(hairy&&uScalp<.5){c=uHair*(.82+l);gl_FragColor=vec4(mix(shd(c),c,lit(n,.0)),1.);return;}
    if(hairy)c=vec3(.985,.88,.78);
    vec3 ref=vec3(.996,.965,.9);vec3 r=c/ref;
    float bl=smoothstep(.0,.06,c.r-c.b-.13)*step(.28,u.y)*step(u.y,.37);
    r=mix(vec3(1.),r,l<.6?1.:.75);
    r=mix(vec3(1.),r,smoothstep(.2,.255,u.y));
    if(bl>0.)r=mix(r,vec3(1.),bl*(1.-uBlush));
    c=uC*r;
    vec2 q=vec2(abs(u.x-.25),u.y);
    c=mix(c,uC*vec3(1.05,.66,.62),max(0.,uBlush-.5)*1.2*(1.-smoothstep(.01,.05,length((q-vec2(.075,.33))*vec2(1.,1.25)))));
    /* Lippen */
    float lp=1.-smoothstep(.6,1.,length((u-vec2(.25,.3805))/vec2(.034,.0105)));c=mix(c,l<.62?c*.8:uLip,lp*uMk.x);
    /* Lidschatten */
    float ls=1.-smoothstep(.55,1.,length((q-vec2(.079,.262))/vec2(.034,.018)));c=mix(c,uMkC,ls*uMk.y*.75);
    if(uFr>0.){vec2 g=u*150.;vec2 i=floor(g);float k=h1(i);vec2 d=fract(g)-.3-.4*vec2(h1(i+3.),h1(i+5.));float z=(1.-smoothstep(.02,.055,abs(length((q-vec2(.05,.325))*vec2(.6,1.6)))));c=mix(c,uC*vec3(.78,.6,.5),step(.55,k)*z*uFr*(1.-smoothstep(.14,.24,length(d))));}
    if(uBeard>0.){float z=smoothstep(.372,.4,u.y)*(1.-smoothstep(.115,.16,abs(u.x-.25)))*(1.-smoothstep(.445,.47,u.y));z=max(z,(1.-smoothstep(.8,1.,length((u-vec2(.25,.366))/vec2(.045,.008)))));z*=1.-(1.-smoothstep(.7,1.,length((u-vec2(.25,.383))/vec2(.036,.011))));float st=uBeard<1.5?.32+.25*step(.5,h1(floor(u*420.))):.86;c=mix(c,uHair*.8,z*st);}
    if(uMark==1){float d=min(abs(u.x-.345+(u.y-.33)*.3),1.);float z=step(d,.0035)*step(.27,u.y)*step(u.y,.4);c=mix(c,uC*vec3(.82,.5,.48),z);}
    if(uMark==2){vec2 w=abs(vec2(q.x-.105,u.y-.335));float z=step(min(abs(w.y-.012),abs(w.y)),.0024)*step(w.x,.02);c=mix(c,uMkC,z);}
    if(uMark==3){vec2 w=vec2(q.x-.105,u.y-.33);float z=step(abs(abs(w.y+w.x*.5)-.012),.0022)*step(abs(w.x),.028)+step(length(w),.005);c=mix(c,uMkC*1.15,min(z,1.));}
    if(uMark==4){vec2 w=(vec2(u.x-.165,u.y-.335))*70.;w.y=-w.y;float r2=w.x*w.x+w.y*w.y-.6;c=mix(c,uMkC,step(r2*r2*r2-w.x*w.x*w.y*w.y*w.y,0.));}
    if(uMark==5){c=mix(c,uC*.35,step(length(u-vec2(.3,.395)),.0035));}
    c=mix(shd(c),c,s);gl_FragColor=vec4(c,1.);return;}
  if(u.y<.24&&u.x>.5){if(a<.35)discard;gl_FragColor=vec4(uBrow*(.75+l*.5),1.);return;}
  if(u.x<.5&&u.y>.75){if(a<.4)discard;
    vec2 m=vec2(u.x<.25?.128:.373,.875);vec2 q=(u-m)/vec2(.052,.066);
    float r=length(q*vec2(1.,.92));vec3 e=mix(uEye,uEye2,smoothstep(-.1,.75,q.y));
    vec3 o=e*(.55+.75*smoothstep(-.6,.9,q.y));
    if(uIris<.5){o*=mix(.55,1.35,smoothstep(.12,.72,l*1.35));}
    else{o*=1.-.25*step(.5,fract(atan(q.x,q.y)*4.))*step(.45,r);}
    float pu=uIris>1.5&&uIris<2.5?length(q*vec2(2.6,.75)):uIris>2.5?abs(q.x)+abs(q.y)*.8:length(q*vec2(1.15,.85));
    o=mix(o,uEye*.2,1.-smoothstep(.34,.4,pu));
    o=mix(o,uEye*.22,smoothstep(.8,.92,r));o=mix(o,uEye*.3,1.-smoothstep(-.75,-.25,q.y));
    o=mix(o,e*1.7+.12,(1.-smoothstep(.1,.16,length(q-vec2(0.,.62))*.6)));
    gl_FragColor=vec4(o,1.);return;}
  if(u.x<.5){if(a<.3)discard;gl_FragColor=vec4(vec3(1.),1.);return;}
  if(u.y<.5){c=mix(vec3(1.),c,.8);gl_FragColor=vec4(c,1.);return;}
  if(u.y<.75){if(a<mix(.93,.4,uLen))discard;gl_FragColor=vec4(mix(vec3(.13,.08,.1),uMkC*.5,uLash),1.);return;}
  if(a<.4)discard;gl_FragColor=vec4(c,1.);}`;
export const HAIR=`uniform vec3 uHair;uniform vec3 uTip;uniform vec3 uStr;uniform vec4 uHp;
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;
  float k=vU.y;vec3 c=uHair;
  c=mix(c,uTip,smoothstep(uHp.x,uHp.x+.35,k)*uHp.y);
  float id=floor(vBR.x*7.+.5);c=mix(c,uStr,step(1.-uHp.z*.5,h1(vec2(id,3.))));
  float st=.93+.12*ns(vec2(vU.x*26.+id*9.,k*2.));c*=st;
  float s=lit(n,.05);vec3 o=mix(shd(c)*.94,c,s);
  float y=vR.y+.006*(ns(vec2(vU.x*40.+id*5.,1.))-.5)*4.;
  float ring=smoothstep(1.487,1.494,y)*(1.-smoothstep(1.508,1.518,y))*step(.0,vBR.y)*smoothstep(.1,.45,dot(n,normalize(cameraPosition-vW)))*step(.32,ns(vec2(vU.x*34.+id*3.,7.)));
  o=mix(o,mix(c,vec3(1.),.42),ring*.75*uHp.w);
  o+=c*rim(n)*.18;gl_FragColor=vec4(o,1.);}`;
export const CLOTH=`uniform int uK;uniform vec4 uA;uniform vec4 uBb;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;uniform vec3 uTr;uniform int uP;uniform float uPs;uniform int uD;uniform float uRib;uniform sampler2D uDec;uniform float uDecOn;uniform float uNeon;
void main(){vec3 p=vBR;
#ifdef CUTTED
  float d=cut(uK,vR,uA,uBb);if(d<0.)discard;hide(p);p=vR;
#else
  float d=1.;hide(p);
#endif
  vec3 n=normalize(vN);bool in_=!gl_FrontFacing;if(in_)n=-n;
  float x=abs(p.x);bool arm=x>.12&&p.y>1.1;
  vec2 u=arm?vec2(p.z+p.y,x*1.):vec2(p.x+(p.z>0.?0.:.5)+p.z*.6,p.y);
  vec3 c=pat(uP,u,uC1,uC2,uPs);float glow=0.;
#ifdef CUTTED
  if(d<uRib){c=uTr;c*=.93+.1*step(.5,fract((arm?u.x:u.x)*90.));}
  else if(d<uRib+.0016&&uRib>0.)c*=.62;
  if(uD==1||uD==2){ // Jeans, Cargo
    float s=abs(p.z+.004);if(!arm&&x>.09&&s<.0012)c*=.6;
    if(uD==1&&!arm&&x>.09&&abs(s-.004)<.0007&&fract(p.y*140.)>.4)c=mix(c,vec3(.95,.75,.4),.8);
    if(p.y>.8&&x<.0012&&p.z>0.)c*=.55;
    if(p.y<uA.x-.03&&p.y>uA.x-.034)c*=.62;
    if(p.z>0.&&abs((uA.x-.034-p.y)-(.105-x)*.8+.02)<.0012&&x>.05&&x<.12&&p.y>.8)c*=.6;
    if(length(vec2(p.x,p.y-uA.x+.016))<.006&&p.z>0.)c=vec3(.8,.76,.68);
    if(uD==2){vec2 q=vec2(p.z+.005,p.y-.6);bool side=x>.088;vec2 w=abs(q)-vec2(.038,.062);float b=max(w.x,w.y);
      if(side&&b<0.){c*=.93;if(b>-.0022)c*=.6;if(abs(q.y-.03)<.0014)c*=.55;if(length(vec2(q.x,q.y-.036))<.004)c=mix(c,vec3(.75),.7);}
      if(abs(p.y-.43)<.0011)c*=.68;}}
  if(uD==3&&!arm&&x>.085&&abs(p.z+.004)<.009)c=mix(c,uTr,step(.0035,abs(p.z+.004)));
  if(uD==4||uD==5&&uBb.y>0.){ // Reißverschluss an der offenen Kante
    if(p.z>-.02&&p.y>uA.x+.02&&abs(x-uBb.y-max(0.,p.y-1.12)*.22-.004)<.0026)c=mix(vec3(.82),vec3(.5),step(.5,fract(p.y*160.)));}
  if(uD==4&&arm&&p.x>0.&&x>.2&&x<.27&&p.z>-.03&&abs(p.y-1.25)<.004)c=uC3;
  if(uD==5&&p.z>0.&&p.y<.98&&p.y>uA.x+.03&&!arm){float e=x-(.066-(p.y-.92)*.35);if(abs(e)<.0015||abs(p.y-.978)<.0014&&x<.05)c*=.66;}
  if(uD==6&&p.z>0.&&!arm){if(x<.0012)c*=.6;if(x<.0075&&abs(x-.0075)<.0011)c*=.8;if(length(vec2(p.x,fract((p.y-.9)*16.)/16.-.03))<.0042)c=uTr;}
  if(uD==16){if(!arm&&abs(p.x-sign(p.x)*.0695)<.0012&&p.z>0.&&p.y<.8)c*=.6;if(p.y>.8&&x<.0012&&p.z>0.)c*=.55;if(p.y<uA.x-.03&&p.y>uA.x-.034)c*=.62;}
  if(uD==13&&!arm){c*=.96+.08*step(.5,fract(u.x*150.));}
  if(uD==14){float z=abs(fract(u.x*52.+.5*abs(fract(u.y*46.)-.5))-.5)*2.;c*=.9+.12*smoothstep(.1,.45,z);}
  if(uDecOn>.5&&p.z>.0&&!arm){vec2 q=vec2(p.x/.1+.5,1.-((p.y-1.075)/.1+.5));if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec4 t=texture2D(uDec,q);c=mix(c,t.rgb,t.a);}}
#endif
  #ifdef SHOE
  { /* vU.x: Teil (0 Sohle, 1 Schuh, 2 Schaft), vBR = (Seite, Höhe, Länge) im Schuhmaß */
    vec3 q=vBR;float sx=abs(q.x);
    if(vU.x<.5){c=uTr;if(q.y>.6&&uD!=10)c*=.94;if(uD==7||uD==8){if(abs(q.y-.62)<.07)c=mix(c,uC1,.85);}}
    else{
      c=uP>0?pat(uP,vec2(q.z*.2+q.x*.05,q.y*.2),uC1,uC2,uPs):uC1;
      if(uD==7||uD==8){
        bool shaft=vU.x>1.5;
        if(!shaft&&q.z>.62){c=uTr;if(q.z<.645)c*=.66;else if(q.z<.9&&q.y>.72&&fract(q.x*9.)<.28&&fract(q.z*26.)<.3)c*=.8;}
        else if(q.z>.12){float lw=.36;if(sx<lw){c=uC2*.93;float ly=shaft?q.y*7.:q.z*13.;if(fract(ly)<.46&&sx<lw*.86)c=uTr;else if(fract(ly)<.56)c*=.75;}else if(sx<lw+.07)c*=.62;}
        else{if(!shaft&&q.y<.55&&q.z<-.35)c=uTr;if(!shaft&&abs(q.z+.35)<.012)c*=.62;}
        if(!shaft&&sx>.55&&abs(q.z+.02-(q.y-.5)*.5)<.055&&q.y>.12)c=uTr;
        if(shaft&&q.y>.9)c*=.72;
      }
      if(uD==9||uD==12){if(vU.x<1.5&&q.z>.1&&sx<.34&&fract(q.z*11.)<.3&&uD==9)c=uTr;if(vU.x>1.5&&uD==9&&q.z>.0&&sx<.4&&fract(q.y*6.)<.26)c=uTr;if(vU.x>1.5&&q.y>.94)c*=.7;if(vU.x<1.5&&abs(q.z-.55)<.012&&uD==9)c*=.6;}
      if(uD==15){if(abs(q.z-.28)<.09&&q.y>.45){c=uC1*1.25;if(sx<.45&&abs(q.z-.28)<.03)c=uTr;}if(abs(q.z-.45)<.012)c*=.6;}
      if(uD==11&&vU.x>1.5)c=mix(uC1,vec3(1.),.6)*(.88+.18*h1(floor(vR.xz*380.)));
    }}
  #endif
  if(in_)c=uC3;
#ifdef CUTTED
  float fl=0.;
  if(!in_&&uRib<.5){ /* gezeichnete Falten: schmale, auslaufende Keile an Gelenken und Bund */
    float w,q;vec2 f;
    if(arm){float e=1.-smoothstep(.03,.15,abs(x-.33));float cu=smoothstep(.43,.52,x);float sh=1.-smoothstep(.12,.24,x);w=max(max(e,cu),sh*.8);f=vec2(x*34.+sin(p.z*30.+p.y*22.)*1.1,(p.y+p.z)*11.);}
    else if(p.y<.84){float kn=1.-smoothstep(.02,.13,abs(p.y-.49));float an=smoothstep(.34,.14,p.y);float cr=smoothstep(.7,.82,p.y)*(1.-smoothstep(.03,.1,x));w=max(max(kn*.85,an),cr);float g=p.x-sign(p.x)*.0695;f=vec2(p.y*30.+g*(p.x>0.?14.:-11.)+cr*x*60.,(g+p.z)*13.+(p.x>0.?4.:0.));}
    else{float b=smoothstep(uA.x+.17,uA.x+.02,p.y)*(uK==1?1.:0.);float ax=smoothstep(.06,.13,x)*smoothstep(1.02,1.16,p.y);w=max(b,ax);f=vec2(p.y*26.+x*(ax>b?46.:16.)+p.z*8.,p.x*12.+p.z*9.);}
    q=ns(f);float t=ns(f*vec2(.9,.55)+7.3);fl=smoothstep(.5,.56,q*.62+t*.38+(w-1.)*.36);
  }
#endif
  if(uP==10&&uNeon>0.)glow=uNeon*step(.3,distance(c,uC1));
  float s=lit(n,.04);if(in_)s*=.35;
#ifdef CUTTED
  s=min(s,1.-fl*.82);if(fl>.5&&dot(n,uL)<-.1)c*=.86;
#endif
  vec3 o=mix(shd(c)*(in_?.9:1.),c,max(s,glow))+c*rim(n)*.12;
  gl_FragColor=vec4(o,1.);}`;
export const LINE=`uniform vec3 uC;uniform int uK;uniform vec4 uA;uniform vec4 uBb;uniform int uM;uniform float uHl;
void main(){vec3 p=vBR;if(uHl>.5&&p.y>1.33&&hl(p)>0.)discard;
  if(uM==1){if(cut(uK,vR,uA,uBb)<.0)discard;}
  hide(p);gl_FragColor=vec4(uC,1.);}`;
