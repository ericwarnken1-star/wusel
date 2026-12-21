(()=>{var Bl=0,mo=1,zl=2;var Ss=1,kl=2,Xi=3,en=0,Re=1,Ie=2,bn=0,hi=1,go=2,_o=3,xo=4,Vl=5,Xn=100,Hl=101,Gl=102,Wl=103,Xl=104,ql=200,Yl=201,Zl=202,Jl=203,sr=204,rr=205,$l=206,Kl=207,jl=208,Ql=209,tc=210,ec=211,nc=212,ic=213,sc=214,Rr=0,Ir=1,Pr=2,ui=3,Lr=4,Dr=5,Ur=6,Nr=7,vo=0,rc=1,ac=2,fn=0,yo=1,Mo=2,bo=3,So=4,wo=5,Ao=6,To=7;var Eo=300,$n=301,mi=302,Fr=303,Or=304,ws=306,ar=1e3,vn=1001,or=1002,Ee=1003,oc=1004;var As=1005;var Me=1006,Br=1007;var Sn=1008;var $e=1009,Co=1010,Ro=1011,qi=1012,zr=1013,dn=1014,Ke=1015,wn=1016,kr=1017,Vr=1018,Yi=1020,Io=35902,Po=35899,Lo=1021,Do=1022,He=1023,Mn=1026,Kn=1027,Uo=1028,Hr=1029,gi=1030,Gr=1031;var Wr=1033,Ts=33776,Es=33777,Cs=33778,Rs=33779,Xr=35840,qr=35841,Yr=35842,Zr=35843,Jr=36196,$r=37492,Kr=37496,jr=37488,Qr=37489,ta=37490,ea=37491,na=37808,ia=37809,sa=37810,ra=37811,aa=37812,oa=37813,la=37814,ca=37815,ha=37816,ua=37817,fa=37818,da=37819,pa=37820,ma=37821,ga=36492,_a=36494,xa=36495,va=36283,ya=36284,Ma=36285,ba=36286;var ss=2300,lr=2301,ir=2302,lo=2400,co=2401,ho=2402;var lc=3200;var cc=0,hc=1,an="",Ye="srgb",fi="srgb-linear",rs="linear",te="srgb";var ci=7680;var uo=519,uc=512,fc=513,dc=514,Sa=515,pc=516,mc=517,wa=518,gc=519,fo=35044;var No="300 es",hn=2e3,as=2001;function Fo(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _c(){let i=os("canvas");return i.style.display="block",i}var Ml={},Bi=null;function Oo(...i){let t="THREE."+i.shift();Bi?Bi("log",t,...i):console.log(t,...i)}function Dt(...i){let t="THREE."+i.shift();Bi?Bi("warn",t,...i):console.warn(t,...i)}function Pt(...i){let t="THREE."+i.shift();Bi?Bi("error",t,...i):console.error(t,...i)}function zi(...i){let t=i.join(" ");t in Ml||(Ml[t]=!0,Dt(...i))}function xc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var za=Math.PI/180,cr=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function yh(i,t){return(i%t+t)%t}function ka(i,t,e){return(1-e)*i+e*t}function Qi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var se=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],p=r[a+0],m=r[a+1],b=r[a+2],g=r[a+3];if(o<=0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(o>=1){t[e+0]=p,t[e+1]=m,t[e+2]=b,t[e+3]=g;return}if(d!==g||c!==p||l!==m||u!==b){let f=c*p+l*m+u*b+d*g;f<0&&(p=-p,m=-m,b=-b,g=-g,f=-f);let h=1-o;if(f<.9995){let w=Math.acos(f),y=Math.sin(w);h=Math.sin(h*w)/y,o=Math.sin(o*w)/y,c=c*h+p*o,l=l*h+m*o,u=u*h+b*o,d=d*h+g*o}else{c=c*h+p*o,l=l*h+m*o,u=u*h+b*o,d=d*h+g*o;let w=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=w,l*=w,u*=w,d*=w}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],p=r[a+1],m=r[a+2],b=r[a+3];return t[e]=o*b+u*d+c*m-l*p,t[e+1]=c*b+u*p+l*d-o*m,t[e+2]=l*b+u*m+o*p-c*d,t[e+3]=u*b-o*d-c*p-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),p=c(n/2),m=c(s/2),b=c(r/2);switch(a){case"XYZ":this._x=p*u*d+l*m*b,this._y=l*m*d-p*u*b,this._z=l*u*b+p*m*d,this._w=l*u*d-p*m*b;break;case"YXZ":this._x=p*u*d+l*m*b,this._y=l*m*d-p*u*b,this._z=l*u*b-p*m*d,this._w=l*u*d+p*m*b;break;case"ZXY":this._x=p*u*d-l*m*b,this._y=l*m*d+p*u*b,this._z=l*u*b+p*m*d,this._w=l*u*d-p*m*b;break;case"ZYX":this._x=p*u*d-l*m*b,this._y=l*m*d+p*u*b,this._z=l*u*b-p*m*d,this._w=l*u*d+p*m*b;break;case"YZX":this._x=p*u*d+l*m*b,this._y=l*m*d+p*u*b,this._z=l*u*b-p*m*d,this._w=l*u*d-p*m*b;break;case"XZY":this._x=p*u*d-l*m*b,this._y=l*m*d-p*u*b,this._z=l*u*b+p*m*d,this._w=l*u*d+p*m*b;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],p=n+o+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Va.copy(this).projectOnVector(t),this.sub(Va)}reflect(t){return this.sub(Va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Va=new G,bl=new un,Bt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],p=n[2],m=n[5],b=n[8],g=s[0],f=s[3],h=s[6],w=s[1],y=s[4],x=s[7],v=s[2],T=s[5],A=s[8];return r[0]=a*g+o*w+c*v,r[3]=a*f+o*y+c*T,r[6]=a*h+o*x+c*A,r[1]=l*g+u*w+d*v,r[4]=l*f+u*y+d*T,r[7]=l*h+u*x+d*A,r[2]=p*g+m*w+b*v,r[5]=p*f+m*y+b*T,r[8]=p*h+m*x+b*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,p=o*c-u*r,m=l*r-a*c,b=e*d+n*p+s*m;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/b;return t[0]=d*g,t[1]=(s*l-u*n)*g,t[2]=(o*n-s*a)*g,t[3]=p*g,t[4]=(u*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=m*g,t[7]=(n*c-l*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ha.makeScale(t,e)),this}rotate(t){return this.premultiply(Ha.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ha=new Bt,Sl=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wl=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mh(){let i={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===te&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===te&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===an?rs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fi]:{primaries:t,whitePoint:n,transfer:rs,toXYZ:Sl,fromXYZ:wl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:te,toXYZ:Sl,fromXYZ:wl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var Zt=Mh();function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ai,hr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ai===void 0&&(Ai=os("canvas")),Ai.width=t.width,Ai.height=t.height;let s=Ai.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ai}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=os("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bh=0,ki=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ga(s[a].image)):r.push(Ga(s[a]))}else r=Ga(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ga(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Sh=0,Wa=new G,Ce=class i extends Nn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vn,s=vn,r=Me,a=Sn,o=He,c=$e,l=i.DEFAULT_ANISOTROPY,u=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=Is(),this.name="",this.source=new ki(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ar:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case or:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ar:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case or:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=Eo;Ce.DEFAULT_ANISOTROPY=1;var zt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],p=c[1],m=c[5],b=c[9],g=c[2],f=c[6],h=c[10];if(Math.abs(u-p)<.01&&Math.abs(d-g)<.01&&Math.abs(b-f)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+g)<.1&&Math.abs(b+f)<.1&&Math.abs(l+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,x=(m+1)/2,v=(h+1)/2,T=(u+p)/4,A=(d+g)/4,R=(b+f)/4;return y>x&&y>v?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=A/n):x>v?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=R/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=A/r,s=R/r),this.set(n,s,r,e),this}let w=Math.sqrt((f-b)*(f-b)+(d-g)*(d-g)+(p-u)*(p-u));return Math.abs(w)<.001&&(w=1),this.x=(f-b)/w,this.y=(d-g)/w,this.z=(p-u)/w,this.w=Math.acos((l+m+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ur=class extends Nn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Me,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new zt(0,0,t,e),this.scissorTest=!1,this.viewport=new zt(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ce(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Me,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ki(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends ur{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ls=class extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fr=class extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zs.copy(n.boundingBox)),zs.applyMatrix4(t.matrixWorld),this.union(zs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ts),ks.subVectors(this.max,ts),Ti.subVectors(t.a,ts),Ei.subVectors(t.b,ts),Ci.subVectors(t.c,ts),Bn.subVectors(Ei,Ti),zn.subVectors(Ci,Ei),ri.subVectors(Ti,Ci);let e=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-ri.z,ri.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,ri.z,0,-ri.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-ri.y,ri.x,0];return!Xa(e,Ti,Ei,Ci,ks)||(e=[1,0,0,0,1,0,0,0,1],!Xa(e,Ti,Ei,Ci,ks))?!1:(Vs.crossVectors(Bn,zn),e=[Vs.x,Vs.y,Vs.z],Xa(e,Ti,Ei,Ci,ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rn=[new G,new G,new G,new G,new G,new G,new G,new G],on=new G,zs=new qn,Ti=new G,Ei=new G,Ci=new G,Bn=new G,zn=new G,ri=new G,ts=new G,ks=new G,Vs=new G,ai=new G;function Xa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ai.fromArray(i,r);let o=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),c=t.dot(ai),l=e.dot(ai),u=n.dot(ai);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var wh=new qn,es=new G,qa=new G,Vi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;es.subVectors(t,this.center);let e=es.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(es,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(es.copy(t.center).add(qa)),this.expandByPoint(es.copy(t.center).sub(qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},In=new G,Ya=new G,Hs=new G,kn=new G,Za=new G,Gs=new G,Ja=new G,dr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ya.copy(t).add(e).multiplyScalar(.5),Hs.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(Ya);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Hs),o=kn.dot(this.direction),c=-kn.dot(Hs),l=kn.lengthSq(),u=Math.abs(1-a*a),d,p,m,b;if(u>0)if(d=a*c-o,p=a*o-c,b=r*u,d>=0)if(p>=-b)if(p<=b){let g=1/u;d*=g,p*=g,m=d*(d+a*p+2*o)+p*(a*d+p+2*c)+l}else p=r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+l;else p<=-b?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+p*(p+2*c)+l):p<=b?(d=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+l):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+p*(p+2*c)+l);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ya).addScaledVector(Hs,p),m}intersectSphere(t,e){In.subVectors(t.center,this.origin);let n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),u>=0?(r=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){Za.subVectors(e,t),Gs.subVectors(n,t),Ja.crossVectors(Za,Gs);let a=this.direction.dot(Ja),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;kn.subVectors(this.origin,t);let c=o*this.direction.dot(Gs.crossVectors(kn,Gs));if(c<0)return null;let l=o*this.direction.dot(Za.cross(kn));if(l<0||c+l>a)return null;let u=-o*kn.dot(Ja);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class i{constructor(t,e,n,s,r,a,o,c,l,u,d,p,m,b,g,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,d,p,m,b,g,f)}set(t,e,n,s,r,a,o,c,l,u,d,p,m,b,g,f){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=p,h[3]=m,h[7]=b,h[11]=g,h[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ri.setFromMatrixColumn(t,0).length(),r=1/Ri.setFromMatrixColumn(t,1).length(),a=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*u,m=a*d,b=o*u,g=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=m+b*l,e[5]=p-g*l,e[9]=-o*c,e[2]=g-p*l,e[6]=b+m*l,e[10]=a*c}else if(t.order==="YXZ"){let p=c*u,m=c*d,b=l*u,g=l*d;e[0]=p+g*o,e[4]=b*o-m,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-b,e[6]=g+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*u,m=c*d,b=l*u,g=l*d;e[0]=p-g*o,e[4]=-a*d,e[8]=b+m*o,e[1]=m+b*o,e[5]=a*u,e[9]=g-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*u,m=a*d,b=o*u,g=o*d;e[0]=c*u,e[4]=b*l-m,e[8]=p*l+g,e[1]=c*d,e[5]=g*l+p,e[9]=m*l-b,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,m=a*l,b=o*c,g=o*l;e[0]=c*u,e[4]=g-p*d,e[8]=b*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=m*d+b,e[10]=p-g*d}else if(t.order==="XZY"){let p=a*c,m=a*l,b=o*c,g=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=p*d+g,e[5]=a*u,e[9]=m*d-b,e[2]=b*d-m,e[6]=o*u,e[10]=g*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ah,t,Th)}lookAt(t,e,n){let s=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Vn.crossVectors(n,Xe),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Vn.crossVectors(n,Xe)),Vn.normalize(),Ws.crossVectors(Xe,Vn),s[0]=Vn.x,s[4]=Ws.x,s[8]=Xe.x,s[1]=Vn.y,s[5]=Ws.y,s[9]=Xe.y,s[2]=Vn.z,s[6]=Ws.z,s[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],p=n[9],m=n[13],b=n[2],g=n[6],f=n[10],h=n[14],w=n[3],y=n[7],x=n[11],v=n[15],T=s[0],A=s[4],R=s[8],_=s[12],S=s[1],P=s[5],F=s[9],C=s[13],L=s[2],U=s[6],D=s[10],B=s[14],V=s[3],q=s[7],Z=s[11],K=s[15];return r[0]=a*T+o*S+c*L+l*V,r[4]=a*A+o*P+c*U+l*q,r[8]=a*R+o*F+c*D+l*Z,r[12]=a*_+o*C+c*B+l*K,r[1]=u*T+d*S+p*L+m*V,r[5]=u*A+d*P+p*U+m*q,r[9]=u*R+d*F+p*D+m*Z,r[13]=u*_+d*C+p*B+m*K,r[2]=b*T+g*S+f*L+h*V,r[6]=b*A+g*P+f*U+h*q,r[10]=b*R+g*F+f*D+h*Z,r[14]=b*_+g*C+f*B+h*K,r[3]=w*T+y*S+x*L+v*V,r[7]=w*A+y*P+x*U+v*q,r[11]=w*R+y*F+x*D+v*Z,r[15]=w*_+y*C+x*B+v*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],p=t[10],m=t[14],b=t[3],g=t[7],f=t[11],h=t[15],w=c*m-l*p,y=o*m-l*d,x=o*p-c*d,v=a*m-l*u,T=a*p-c*u,A=a*d-o*u;return e*(g*w-f*y+h*x)-n*(b*w-f*v+h*T)+s*(b*y-g*v+h*A)-r*(b*x-g*T+f*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],p=t[10],m=t[11],b=t[12],g=t[13],f=t[14],h=t[15],w=d*f*l-g*p*l+g*c*m-o*f*m-d*c*h+o*p*h,y=b*p*l-u*f*l-b*c*m+a*f*m+u*c*h-a*p*h,x=u*g*l-b*d*l+b*o*m-a*g*m-u*o*h+a*d*h,v=b*d*c-u*g*c-b*o*p+a*g*p+u*o*f-a*d*f,T=e*w+n*y+s*x+r*v;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=w*A,t[1]=(g*p*r-d*f*r-g*s*m+n*f*m+d*s*h-n*p*h)*A,t[2]=(o*f*r-g*c*r+g*s*l-n*f*l-o*s*h+n*c*h)*A,t[3]=(d*c*r-o*p*r-d*s*l+n*p*l+o*s*m-n*c*m)*A,t[4]=y*A,t[5]=(u*f*r-b*p*r+b*s*m-e*f*m-u*s*h+e*p*h)*A,t[6]=(b*c*r-a*f*r-b*s*l+e*f*l+a*s*h-e*c*h)*A,t[7]=(a*p*r-u*c*r+u*s*l-e*p*l-a*s*m+e*c*m)*A,t[8]=x*A,t[9]=(b*d*r-u*g*r-b*n*m+e*g*m+u*n*h-e*d*h)*A,t[10]=(a*g*r-b*o*r+b*n*l-e*g*l-a*n*h+e*o*h)*A,t[11]=(u*o*r-a*d*r-u*n*l+e*d*l+a*n*m-e*o*m)*A,t[12]=v*A,t[13]=(u*g*s-b*d*s+b*n*p-e*g*p-u*n*f+e*d*f)*A,t[14]=(b*o*s-a*g*s-b*n*c+e*g*c+a*n*f-e*o*f)*A,t[15]=(a*d*s-u*o*s+u*n*c-e*d*c-a*n*p+e*o*p)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,p=r*l,m=r*u,b=r*d,g=a*u,f=a*d,h=o*d,w=c*l,y=c*u,x=c*d,v=n.x,T=n.y,A=n.z;return s[0]=(1-(g+h))*v,s[1]=(m+x)*v,s[2]=(b-y)*v,s[3]=0,s[4]=(m-x)*T,s[5]=(1-(p+h))*T,s[6]=(f+w)*T,s[7]=0,s[8]=(b+y)*A,s[9]=(f-w)*A,s[10]=(1-(p+g))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;if(t.x=s[12],t.y=s[13],t.z=s[14],this.determinant()===0)return n.set(1,1,1),e.identity(),this;let r=Ri.set(s[0],s[1],s[2]).length(),a=Ri.set(s[4],s[5],s[6]).length(),o=Ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),ln.copy(this);let l=1/r,u=1/a,d=1/o;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=u,ln.elements[5]*=u,ln.elements[6]*=u,ln.elements[8]*=d,ln.elements[9]*=d,ln.elements[10]*=d,e.setFromRotationMatrix(ln),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=hn,c=!1){let l=this.elements,u=2*r/(e-t),d=2*r/(n-s),p=(e+t)/(e-t),m=(n+s)/(n-s),b,g;if(c)b=r/(a-r),g=a*r/(a-r);else if(o===hn)b=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===as)b=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=b,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=hn,c=!1){let l=this.elements,u=2/(e-t),d=2/(n-s),p=-(e+t)/(e-t),m=-(n+s)/(n-s),b,g;if(c)b=1/(a-r),g=a/(a-r);else if(o===hn)b=-2/(a-r),g=-(a+r)/(a-r);else if(o===as)b=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=b,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ri=new G,ln=new fe,Ah=new G(0,0,0),Th=new G(1,1,1),Vn=new G,Ws=new G,Xe=new G,Al=new fe,Tl=new un,nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Al.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Al,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Eh=0,El=new G,Ii=new un,Pn=new fe,Xs=new G,ns=new G,Ch=new G,Rh=new un,Cl=new G(1,0,0),Rl=new G(0,1,0),Il=new G(0,0,1),Pl={type:"added"},Ih={type:"removed"},Pi={type:"childadded",child:null},$a={type:"childremoved",child:null},sn=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new nn,n=new un,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Bt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(Cl,t)}rotateY(t){return this.rotateOnAxis(Rl,t)}rotateZ(t){return this.rotateOnAxis(Il,t)}translateOnAxis(t,e){return El.copy(t).applyQuaternion(this.quaternion),this.position.add(El.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cl,t)}translateY(t){return this.translateOnAxis(Rl,t)}translateZ(t){return this.translateOnAxis(Il,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xs.copy(t):Xs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(ns,Xs,this.up):Pn.lookAt(Xs,ns,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pl),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ih),$a.child=t,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pl),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,t,Ch),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Rh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),p=a(t.skeletons),m=a(t.animations),b=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),b.length>0&&(n.nodes=b)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};sn.DEFAULT_UP=new G(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cn=new G,Ln=new G,Ka=new G,Dn=new G,Li=new G,Di=new G,Ll=new G,ja=new G,Qa=new G,to=new G,eo=new zt,no=new zt,io=new zt,Wn=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),cn.subVectors(t,e),s.cross(cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){cn.subVectors(s,e),Ln.subVectors(n,e),Ka.subVectors(t,e);let a=cn.dot(cn),o=cn.dot(Ln),c=cn.dot(Ka),l=Ln.dot(Ln),u=Ln.dot(Ka),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,m=(l*c-o*u)*p,b=(a*u-o*c)*p;return r.set(1-m-b,b,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Dn.x),c.addScaledVector(a,Dn.y),c.addScaledVector(o,Dn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return eo.setScalar(0),no.setScalar(0),io.setScalar(0),eo.fromBufferAttribute(t,e),no.fromBufferAttribute(t,n),io.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(eo,r.x),a.addScaledVector(no,r.y),a.addScaledVector(io,r.z),a}static isFrontFacing(t,e,n,s){return cn.subVectors(n,e),Ln.subVectors(t,e),cn.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),cn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Li.subVectors(s,n),Di.subVectors(r,n),ja.subVectors(t,n);let c=Li.dot(ja),l=Di.dot(ja);if(c<=0&&l<=0)return e.copy(n);Qa.subVectors(t,s);let u=Li.dot(Qa),d=Di.dot(Qa);if(u>=0&&d<=u)return e.copy(s);let p=c*d-u*l;if(p<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(Li,a);to.subVectors(t,r);let m=Li.dot(to),b=Di.dot(to);if(b>=0&&m<=b)return e.copy(r);let g=m*l-c*b;if(g<=0&&l>=0&&b<=0)return o=l/(l-b),e.copy(n).addScaledVector(Di,o);let f=u*b-m*d;if(f<=0&&d-u>=0&&m-b>=0)return Ll.subVectors(r,s),o=(d-u)/(d-u+(m-b)),e.copy(s).addScaledVector(Ll,o);let h=1/(f+g+p);return a=g*h,o=p*h,e.copy(n).addScaledVector(Li,a).addScaledVector(Di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},qs={h:0,s:0,l:0};function so(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=yh(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=so(a,r,t+1/3),this.g=so(a,r,t),this.b=so(a,r,t-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=vc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return Zt.workingToColorSpace(De.copy(this),t),Math.round(qt(De.r*255,0,255))*65536+Math.round(qt(De.g*255,0,255))*256+Math.round(qt(De.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(De.copy(this),e);let n=De.r,s=De.g,r=De.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Ye){Zt.workingToColorSpace(De.copy(this),t);let e=De.r,n=De.g,s=De.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(qs);let n=ka(Hn.h,qs.h,e),s=ka(Hn.s,qs.s,e),r=ka(Hn.l,qs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new jt;jt.NAMES=vc;var Ph=0,di=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=hi,this.side=en,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sr,this.blendDst=rr,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ci,this.stencilZFail=ci,this.stencilZPass=ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hi&&(n.blending=this.blending),this.side!==en&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sr&&(n.blendSrc=this.blendSrc),this.blendDst!==rr&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ui&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},hs=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ve=new G,Ys=new se,Lh=0,me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fo,this.updateRanges=[],this.gpuType=Ke,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ys.fromBufferAttribute(this,e),Ys.applyMatrix3(t),this.setXY(e,Ys.x,Ys.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fo&&(t.usage=this.usage),t}};var us=class extends me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fs=class extends me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var tn=class extends me{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dh=0,Qe=new fe,ro=new sn,Ui=new G,qe=new qn,is=new qn,Te=new G,rn=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fo(t)?fs:us)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return ro.lookAt(t),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];is.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors(qe.min,is.min),qe.expandByPoint(Te),Te.addVectors(qe.max,is.max),qe.expandByPoint(Te)):(qe.expandByPoint(is.min),qe.expandByPoint(is.max))}qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Te));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Te.fromBufferAttribute(o,l),c&&(Ui.fromBufferAttribute(t,l),Te.add(Ui)),s=Math.max(s,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new me(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new G,c[R]=new G;let l=new G,u=new G,d=new G,p=new se,m=new se,b=new se,g=new G,f=new G;function h(R,_,S){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,_),d.fromBufferAttribute(n,S),p.fromBufferAttribute(r,R),m.fromBufferAttribute(r,_),b.fromBufferAttribute(r,S),u.sub(l),d.sub(l),m.sub(p),b.sub(p);let P=1/(m.x*b.y-b.x*m.y);isFinite(P)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(d,-m.y).multiplyScalar(P),f.copy(d).multiplyScalar(m.x).addScaledVector(u,-b.x).multiplyScalar(P),o[R].add(g),o[_].add(g),o[S].add(g),c[R].add(f),c[_].add(f),c[S].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,_=w.length;R<_;++R){let S=w[R],P=S.start,F=S.count;for(let C=P,L=P+F;C<L;C+=3)h(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new G,x=new G,v=new G,T=new G;function A(R){v.fromBufferAttribute(s,R),T.copy(v);let _=o[R];y.copy(_),y.sub(v.multiplyScalar(v.dot(_))).normalize(),x.crossVectors(T,_);let P=x.dot(c[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,_=w.length;R<_;++R){let S=w[R],P=S.start,F=S.count;for(let C=P,L=P+F;C<L;C+=3)A(t.getX(C+0)),A(t.getX(C+1)),A(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,u=new G,d=new G;if(t)for(let p=0,m=t.count;p<m;p+=3){let b=t.getX(p+0),g=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,b),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,f),o.add(u),c.add(u),l.add(u),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,p=new l.constructor(c.length*u),m=0,b=0;for(let g=0,f=c.length;g<f;g++){o.isInterleavedBufferAttribute?m=c[g]*o.data.stride+o.offset:m=c[g]*u;for(let h=0;h<u;h++)p[b++]=l[m++]}return new me(p,u,d)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let p=l[u],m=t(p,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,p=l.length;d<p;d++){let m=l[d];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let p=0,m=d.length;p<m;p++)u.push(d[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dl=new fe,oi=new dr,Zs=new Vi,Ul=new G,Js=new G,$s=new G,Ks=new G,ao=new G,js=new G,Nl=new G,Qs=new G,Oe=class extends sn{constructor(t=new rn,e=new hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){js.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(ao.fromBufferAttribute(d,t),a?js.addScaledVector(ao,u):js.addScaledVector(ao.sub(e),u))}e.add(js)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(Zs.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Zs,Ul)===null||oi.origin.distanceToSquared(Ul)>(t.far-t.near)**2))&&(Dl.copy(r).invert(),oi.copy(t.ray).applyMatrix4(Dl),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,g=p.length;b<g;b++){let f=p[b],h=a[f.materialIndex],w=Math.max(f.start,m.start),y=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let x=w,v=y;x<v;x+=3){let T=o.getX(x),A=o.getX(x+1),R=o.getX(x+2);s=tr(this,h,t,n,l,u,d,T,A,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let b=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let f=b,h=g;f<h;f+=3){let w=o.getX(f),y=o.getX(f+1),x=o.getX(f+2);s=tr(this,a,t,n,l,u,d,w,y,x),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let b=0,g=p.length;b<g;b++){let f=p[b],h=a[f.materialIndex],w=Math.max(f.start,m.start),y=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let x=w,v=y;x<v;x+=3){let T=x,A=x+1,R=x+2;s=tr(this,h,t,n,l,u,d,T,A,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let b=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let f=b,h=g;f<h;f+=3){let w=f,y=f+1,x=f+2;s=tr(this,a,t,n,l,u,d,w,y,x),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Uh(i,t,e,n,s,r,a,o){let c;if(t.side===Re?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===en,o),c===null)return null;Qs.copy(o),Qs.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Qs);return l<e.near||l>e.far?null:{distance:l,point:Qs.clone(),object:i}}function tr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Js),i.getVertexPosition(c,$s),i.getVertexPosition(l,Ks);let u=Uh(i,t,e,n,Js,$s,Ks,Nl);if(u){let d=new G;Wn.getBarycoord(Nl,Js,$s,Ks,d),s&&(u.uv=Wn.getInterpolatedAttribute(s,o,c,l,d,new se)),r&&(u.uv1=Wn.getInterpolatedAttribute(r,o,c,l,d,new se)),a&&(u.normal=Wn.getInterpolatedAttribute(a,o,c,l,d,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new G,materialIndex:0};Wn.getNormal(Js,$s,Ks,p.normal),u.face=p,u.barycoord=d}return u}var Hi=class i extends rn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],p=0,m=0;b("z","y","x",-1,-1,n,e,t,a,r,0),b("z","y","x",1,-1,n,e,-t,a,r,1),b("x","z","y",1,1,t,n,e,s,a,2),b("x","z","y",1,-1,t,n,-e,s,a,3),b("x","y","z",1,-1,t,e,n,s,r,4),b("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tn(l,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(d,2));function b(g,f,h,w,y,x,v,T,A,R,_){let S=x/A,P=v/R,F=x/2,C=v/2,L=T/2,U=A+1,D=R+1,B=0,V=0,q=new G;for(let Z=0;Z<D;Z++){let K=Z*P-C;for(let et=0;et<U;et++){let _t=et*S-F;q[g]=_t*w,q[f]=K*y,q[h]=L,l.push(q.x,q.y,q.z),q[g]=0,q[f]=0,q[h]=T>0?1:-1,u.push(q.x,q.y,q.z),d.push(et/A),d.push(1-Z/R),B+=1}}for(let Z=0;Z<R;Z++)for(let K=0;K<A;K++){let et=p+K+U*Z,_t=p+K+U*(Z+1),Tt=p+(K+1)+U*(Z+1),Ft=p+(K+1)+U*Z;c.push(et,_t,Ft),c.push(_t,Tt,Ft),V+=6}o.addGroup(m,V,_),m+=V,p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _i(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ne(i){let t={};for(let e=0;e<i.length;e++){let n=_i(i[e]);for(let s in n)t[s]=n[s]}return t}function Nh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var yc={clone:_i,merge:Ne},Fh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fh,this.fragmentShader=Oh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_i(t.uniforms),this.uniformsGroups=Nh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ds=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gn=new G,Fl=new se,Ol=new se,Ue=class extends ds{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,Fl,Ol),e.subVectors(Ol,Fl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(za*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ni=-90,Fi=1,pr=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(Ni,Fi,t,e);s.layers=this.layers,this.add(s);let r=new Ue(Ni,Fi,t,e);r.layers=this.layers,this.add(r);let a=new Ue(Ni,Fi,t,e);a.layers=this.layers,this.add(a);let o=new Ue(Ni,Fi,t,e);o.layers=this.layers,this.add(o);let c=new Ue(Ni,Fi,t,e);c.layers=this.layers,this.add(c);let l=new Ue(Ni,Fi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===as)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,p,m),t.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},ps=class extends Ce{constructor(t=[],e=$n,n,s,r,a,o,c,l,u){super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ms=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ps(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Hi(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:_i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:bn});r.uniforms.tEquirect.value=e;let a=new Oe(s,r),o=e.minFilter;return e.minFilter===Sn&&(e.minFilter=Me),new pr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},yn=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bh={type:"move"},Gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let f=e.getJointPose(g,n),h=this._getHandJoint(l,g);f!==null&&(h.matrix.fromArray(f.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=f.radius),h.visible=f!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=u.position.distanceTo(d.position),m=.02,b=.005;l.inputState.pinching&&p>m+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=m-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bh)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var gs=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Wi=class extends Ce{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ee,u=Ee,d,p){super(null,a,o,c,l,u,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oo=new G,zh=new G,kh=new Bt,xn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=oo.subVectors(n,e).cross(zh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(oo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||kh.getNormalMatrix(t),s=this.coplanarPoint(oo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},li=new Vi,Vh=new se(.5,.5),er=new G,_s=class{constructor(t=new xn,e=new xn,n=new xn,s=new xn,r=new xn,a=new xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],p=r[6],m=r[7],b=r[8],g=r[9],f=r[10],h=r[11],w=r[12],y=r[13],x=r[14],v=r[15];if(s[0].setComponents(l-a,m-u,h-b,v-w).normalize(),s[1].setComponents(l+a,m+u,h+b,v+w).normalize(),s[2].setComponents(l+o,m+d,h+g,v+y).normalize(),s[3].setComponents(l-o,m-d,h-g,v-y).normalize(),n)s[4].setComponents(c,p,f,x).normalize(),s[5].setComponents(l-c,m-p,h-f,v-x).normalize();else if(s[4].setComponents(l-c,m-p,h-f,v-x).normalize(),e===hn)s[5].setComponents(l+c,m+p,h+f,v+x).normalize();else if(e===as)s[5].setComponents(c,p,f,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){li.center.set(0,0,0);let e=Vh.distanceTo(t.center);return li.radius=.7071067811865476+e,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(er.x=s.normal.x>0?t.max.x:t.min.x,er.y=s.normal.y>0?t.max.y:t.min.y,er.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(er)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xs=class extends Ce{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yn=class extends Ce{constructor(t,e,n=dn,s,r,a,o=Ee,c=Ee,l,u=Mn,d=1){if(u!==Mn&&u!==Kn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ki(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mr=class extends Yn{constructor(t,e=dn,n=$n,s,r,a=Ee,o=Ee,c,l=Mn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vs=class extends Ce{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ys=class i extends rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=t/o,p=e/c,m=[],b=[],g=[],f=[];for(let h=0;h<u;h++){let w=h*p-a;for(let y=0;y<l;y++){let x=y*d-r;b.push(x,-w,0),g.push(0,0,1),f.push(y/o),f.push(1-h/c)}}for(let h=0;h<c;h++)for(let w=0;w<o;w++){let y=w+l*h,x=w+l*(h+1),v=w+1+l*(h+1),T=w+1+l*h;m.push(y,x,T),m.push(x,v,T)}this.setIndex(m),this.setAttribute("position",new tn(b,3)),this.setAttribute("normal",new tn(g,3)),this.setAttribute("uv",new tn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var gr=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var _r=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xr=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function nr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}var pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vr=class extends pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lo,endingEnd:lo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case co:r=t,o=2*e-n;break;case ho:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case co:a=t,c=2*n-e;break;case ho:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,b=(n-e)/(s-e),g=b*b,f=g*b,h=-p*f+2*p*g-p*b,w=(1+p)*f+(-1.5-2*p)*g+(-.5+p)*b+1,y=(-1-m)*f+(1.5+m)*g+.5*b,x=m*f-m*g;for(let v=0;v!==o;++v)r[v]=h*a[u+v]+w*a[l+v]+y*a[c+v]+x*a[d+v];return r}},yr=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),d=1-u;for(let p=0;p!==o;++p)r[p]=a[l+p]*d+a[c+p]*u;return r}},Mr=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nr(e,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:nr(t.times,Array),values:nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Mr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ss:e=this.InterpolantFactoryMethodDiscrete;break;case lr:e=this.InterpolantFactoryMethodLinear;break;case ir:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ss;case this.InterpolantFactoryMethodLinear:return lr;case this.InterpolantFactoryMethodSmooth:return ir}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Pt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Pt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&vh(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Pt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ir,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,p=d-n,m=d+n;for(let b=0;b!==n;++b){let g=e[d+b];if(g!==e[p+b]||g!==e[m+b]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,p=a*n;for(let m=0;m!==n;++m)e[p+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Je.prototype.ValueTypeName="";Je.prototype.TimeBufferType=Float32Array;Je.prototype.ValueBufferType=Float32Array;Je.prototype.DefaultInterpolation=lr;var Zn=class extends Je{constructor(t,e,n){super(t,e,n)}};Zn.prototype.ValueTypeName="bool";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=ss;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};br.prototype.ValueTypeName="color";var Sr=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};Sr.prototype.ValueTypeName="number";var wr=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)un.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ms=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new wr(this.times,this.values,this.getValueSize(),t)}};Ms.prototype.ValueTypeName="quaternion";Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends Je{constructor(t,e,n){super(t,e,n)}};Jn.prototype.ValueTypeName="string";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=ss;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};Ar.prototype.ValueTypeName="vector";var Tr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=l.length;d<p;d+=2){let m=l[d],b=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mc=new Tr,Er=class{constructor(t){this.manager=t!==void 0?t:Mc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Er.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs=class extends ds{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Cr=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var zo="\\[\\]\\.:\\/",Hh=new RegExp("["+zo+"]","g"),ko="[^"+zo+"]",Gh="[^"+zo.replace("\\.","")+"]",Wh=/((?:WC+[\/:])*)/.source.replace("WC",ko),Xh=/(WCOD+)?/.source.replace("WCOD",Gh),qh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ko),Yh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ko),Zh=new RegExp("^"+Wh+Xh+qh+Yh+"$"),Jh=["material","materials","bones","map"],po=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hh,"")}static parseTrackName(t){let e=Zh.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Pt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=po;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a0=new Float32Array(1);function Vo(i,t,e,n){let s=$h(n);switch(e){case Lo:return i*t;case Uo:return i*t/s.components*s.byteLength;case Hr:return i*t/s.components*s.byteLength;case gi:return i*t*2/s.components*s.byteLength;case Gr:return i*t*2/s.components*s.byteLength;case Do:return i*t*3/s.components*s.byteLength;case He:return i*t*4/s.components*s.byteLength;case Wr:return i*t*4/s.components*s.byteLength;case Ts:case Es:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cs:case Rs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qr:case Zr:return Math.max(i,16)*Math.max(t,8)/4;case Xr:case Yr:return Math.max(i,8)*Math.max(t,8)/2;case Jr:case $r:case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kr:case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ma:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ga:case _a:case xa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case va:case ya:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ma:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $h(i){switch(i){case $e:case Co:return{byteLength:1,components:1};case qi:case Ro:case wn:return{byteLength:2,components:1};case kr:case Vr:return{byteLength:2,components:4};case dn:case zr:case Ke:return{byteLength:4,components:1};case Io:case Po:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"182"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="182");function Wc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jh(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((m,b)=>m.start-b.start);let p=0;for(let m=1;m<d.length;m++){let b=d[p],g=d[m];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++p,d[p]=g)}d.length=p+1;for(let m=0,b=d.length;m<b;m++){let g=d[m];i.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Qh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,eu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,su=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ru=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,au=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ou=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,lu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,du=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,pu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Su=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,wu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Au=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ru="gl_FragColor = linearToOutputTexel( gl_FragColor );",Iu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Lu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Du=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Uu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ou=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ku=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gu=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Xu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,qu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yu=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ju=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$u=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ku=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ju=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,df=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Sf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Af=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ef=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Rf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,If=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Df=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ff=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Of=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Gf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,td=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ed=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ad=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,od=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ld=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ud=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fd=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pd=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,md=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_d=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xd=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vd=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,yd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Md=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bd=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sd=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wd=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ad=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Td=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ed=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Id=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Pd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ld=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kt={alphahash_fragment:Qh,alphahash_pars_fragment:tu,alphamap_fragment:eu,alphamap_pars_fragment:nu,alphatest_fragment:iu,alphatest_pars_fragment:su,aomap_fragment:ru,aomap_pars_fragment:au,batching_pars_vertex:ou,batching_vertex:lu,begin_vertex:cu,beginnormal_vertex:hu,bsdfs:uu,iridescence_fragment:fu,bumpmap_pars_fragment:du,clipping_planes_fragment:pu,clipping_planes_pars_fragment:mu,clipping_planes_pars_vertex:gu,clipping_planes_vertex:_u,color_fragment:xu,color_pars_fragment:vu,color_pars_vertex:yu,color_vertex:Mu,common:bu,cube_uv_reflection_fragment:Su,defaultnormal_vertex:wu,displacementmap_pars_vertex:Au,displacementmap_vertex:Tu,emissivemap_fragment:Eu,emissivemap_pars_fragment:Cu,colorspace_fragment:Ru,colorspace_pars_fragment:Iu,envmap_fragment:Pu,envmap_common_pars_fragment:Lu,envmap_pars_fragment:Du,envmap_pars_vertex:Uu,envmap_physical_pars_fragment:Xu,envmap_vertex:Nu,fog_vertex:Fu,fog_pars_vertex:Ou,fog_fragment:Bu,fog_pars_fragment:zu,gradientmap_pars_fragment:ku,lightmap_pars_fragment:Vu,lights_lambert_fragment:Hu,lights_lambert_pars_fragment:Gu,lights_pars_begin:Wu,lights_toon_fragment:qu,lights_toon_pars_fragment:Yu,lights_phong_fragment:Zu,lights_phong_pars_fragment:Ju,lights_physical_fragment:$u,lights_physical_pars_fragment:Ku,lights_fragment_begin:ju,lights_fragment_maps:Qu,lights_fragment_end:tf,logdepthbuf_fragment:ef,logdepthbuf_pars_fragment:nf,logdepthbuf_pars_vertex:sf,logdepthbuf_vertex:rf,map_fragment:af,map_pars_fragment:of,map_particle_fragment:lf,map_particle_pars_fragment:cf,metalnessmap_fragment:hf,metalnessmap_pars_fragment:uf,morphinstance_vertex:ff,morphcolor_vertex:df,morphnormal_vertex:pf,morphtarget_pars_vertex:mf,morphtarget_vertex:gf,normal_fragment_begin:_f,normal_fragment_maps:xf,normal_pars_fragment:vf,normal_pars_vertex:yf,normal_vertex:Mf,normalmap_pars_fragment:bf,clearcoat_normal_fragment_begin:Sf,clearcoat_normal_fragment_maps:wf,clearcoat_pars_fragment:Af,iridescence_pars_fragment:Tf,opaque_fragment:Ef,packing:Cf,premultiplied_alpha_fragment:Rf,project_vertex:If,dithering_fragment:Pf,dithering_pars_fragment:Lf,roughnessmap_fragment:Df,roughnessmap_pars_fragment:Uf,shadowmap_pars_fragment:Nf,shadowmap_pars_vertex:Ff,shadowmap_vertex:Of,shadowmask_pars_fragment:Bf,skinbase_vertex:zf,skinning_pars_vertex:kf,skinning_vertex:Vf,skinnormal_vertex:Hf,specularmap_fragment:Gf,specularmap_pars_fragment:Wf,tonemapping_fragment:Xf,tonemapping_pars_fragment:qf,transmission_fragment:Yf,transmission_pars_fragment:Zf,uv_pars_fragment:Jf,uv_pars_vertex:$f,uv_vertex:Kf,worldpos_vertex:jf,background_vert:Qf,background_frag:td,backgroundCube_vert:ed,backgroundCube_frag:nd,cube_vert:id,cube_frag:sd,depth_vert:rd,depth_frag:ad,distance_vert:od,distance_frag:ld,equirect_vert:cd,equirect_frag:hd,linedashed_vert:ud,linedashed_frag:fd,meshbasic_vert:dd,meshbasic_frag:pd,meshlambert_vert:md,meshlambert_frag:gd,meshmatcap_vert:_d,meshmatcap_frag:xd,meshnormal_vert:vd,meshnormal_frag:yd,meshphong_vert:Md,meshphong_frag:bd,meshphysical_vert:Sd,meshphysical_frag:wd,meshtoon_vert:Ad,meshtoon_frag:Td,points_vert:Ed,points_frag:Cd,shadow_vert:Rd,shadow_frag:Id,sprite_vert:Pd,sprite_frag:Ld},ut={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Tn={basic:{uniforms:Ne([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Ne([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new jt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Ne([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Ne([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Ne([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new jt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Ne([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Ne([ut.points,ut.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Ne([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Ne([ut.common,ut.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Ne([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Ne([ut.sprite,ut.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:Ne([ut.common,ut.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:Ne([ut.lights,ut.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Tn.physical={uniforms:Ne([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Aa={r:0,b:0,g:0},xi=new nn,Dd=new fe;function Ud(i,t,e,n,s,r,a){let o=new jt(0),c=r===!0?0:1,l,u,d=null,p=0,m=null;function b(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function g(y){let x=!1,v=b(y);v===null?h(o,c):v&&v.isColor&&(h(v,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(y,x){let v=b(x);v&&(v.isCubeTexture||v.mapping===ws)?(u===void 0&&(u=new Oe(new Hi(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:_i(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),xi.copy(x.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Dd.makeRotationFromEuler(xi)),u.material.toneMapped=Zt.getTransfer(v.colorSpace)!==te,(d!==v||p!==v.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=v,p=v.version,m=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Oe(new ys(2,2),new Be({name:"BackgroundMaterial",uniforms:_i(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(v.colorSpace)!==te,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||p!==v.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,d=v,p=v.version,m=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function h(y,x){y.getRGB(Aa,Bo(i)),n.buffers.color.setClear(Aa.r,Aa.g,Aa.b,x,a)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),c=x,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,h(o,c)},render:g,addToRenderList:f,dispose:w}}function Nd(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(S,P,F,C,L){let U=!1,D=d(C,F,P);r!==D&&(r=D,l(r.object)),U=m(S,C,F,L),U&&b(S,C,F,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,x(S,P,F,C),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function d(S,P,F){let C=F.wireframe===!0,L=n[S.id];L===void 0&&(L={},n[S.id]=L);let U=L[P.id];U===void 0&&(U={},L[P.id]=U);let D=U[C];return D===void 0&&(D=p(c()),U[C]=D),D}function p(S){let P=[],F=[],C=[];for(let L=0;L<e;L++)P[L]=0,F[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:C,object:S,attributes:{},index:null}}function m(S,P,F,C){let L=r.attributes,U=P.attributes,D=0,B=F.getAttributes();for(let V in B)if(B[V].location>=0){let Z=L[V],K=U[V];if(K===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),Z===void 0||Z.attribute!==K||K&&Z.data!==K.data)return!0;D++}return r.attributesNum!==D||r.index!==C}function b(S,P,F,C){let L={},U=P.attributes,D=0,B=F.getAttributes();for(let V in B)if(B[V].location>=0){let Z=U[V];Z===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor));let K={};K.attribute=Z,Z&&Z.data&&(K.data=Z.data),L[V]=K,D++}r.attributes=L,r.attributesNum=D,r.index=C}function g(){let S=r.newAttributes;for(let P=0,F=S.length;P<F;P++)S[P]=0}function f(S){h(S,0)}function h(S,P){let F=r.newAttributes,C=r.enabledAttributes,L=r.attributeDivisors;F[S]=1,C[S]===0&&(i.enableVertexAttribArray(S),C[S]=1),L[S]!==P&&(i.vertexAttribDivisor(S,P),L[S]=P)}function w(){let S=r.newAttributes,P=r.enabledAttributes;for(let F=0,C=P.length;F<C;F++)P[F]!==S[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function y(S,P,F,C,L,U,D){D===!0?i.vertexAttribIPointer(S,P,F,L,U):i.vertexAttribPointer(S,P,F,C,L,U)}function x(S,P,F,C){g();let L=C.attributes,U=F.getAttributes(),D=P.defaultAttributeValues;for(let B in U){let V=U[B];if(V.location>=0){let q=L[B];if(q===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),q!==void 0){let Z=q.normalized,K=q.itemSize,et=t.get(q);if(et===void 0)continue;let _t=et.buffer,Tt=et.type,Ft=et.bytesPerElement,J=Tt===i.INT||Tt===i.UNSIGNED_INT||q.gpuType===zr;if(q.isInterleavedBufferAttribute){let Q=q.data,pt=Q.stride,St=q.offset;if(Q.isInstancedInterleavedBuffer){for(let rt=0;rt<V.locationSize;rt++)h(V.location+rt,Q.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let rt=0;rt<V.locationSize;rt++)f(V.location+rt);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let rt=0;rt<V.locationSize;rt++)y(V.location+rt,K/V.locationSize,Tt,Z,pt*Ft,(St+K/V.locationSize*rt)*Ft,J)}else{if(q.isInstancedBufferAttribute){for(let Q=0;Q<V.locationSize;Q++)h(V.location+Q,q.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Q=0;Q<V.locationSize;Q++)f(V.location+Q);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let Q=0;Q<V.locationSize;Q++)y(V.location+Q,K/V.locationSize,Tt,Z,K*Ft,K/V.locationSize*Q*Ft,J)}}else if(D!==void 0){let Z=D[B];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(V.location,Z);break;case 3:i.vertexAttrib3fv(V.location,Z);break;case 4:i.vertexAttrib4fv(V.location,Z);break;default:i.vertexAttrib1fv(V.location,Z)}}}}w()}function v(){R();for(let S in n){let P=n[S];for(let F in P){let C=P[F];for(let L in C)u(C[L].object),delete C[L];delete P[F]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;let P=n[S.id];for(let F in P){let C=P[F];for(let L in C)u(C[L].object),delete C[L];delete P[F]}delete n[S.id]}function A(S){for(let P in n){let F=n[P];if(F[S.id]===void 0)continue;let C=F[S.id];for(let L in C)u(C[L].object),delete C[L];delete F[S.id]}}function R(){_(),a=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:_,dispose:v,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:f,disableUnusedAttributes:w}}function Fd(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function o(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let m=0;for(let b=0;b<d;b++)m+=u[b];e.update(m,n,1)}function c(l,u,d,p){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let b=0;b<l.length;b++)a(l[b],u[b],p[b]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,d);let b=0;for(let g=0;g<d;g++)b+=u[g]*p[g];e.update(b,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Od(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==He&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let R=A===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==$e&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ke&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(Dt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:b,maxTextureSize:g,maxCubemapSize:f,maxAttributes:h,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:x,maxSamples:v,samples:T}}function Bd(i){let t=this,e=null,n=0,s=!1,r=!1,a=new xn,o=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||n!==0||s;return s=p,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,m){let b=d.clippingPlanes,g=d.clipIntersection,f=d.clipShadows,h=i.get(d);if(!s||b===null||b.length===0||r&&!f)r?u(null):l();else{let w=r?0:n,y=w*4,x=h.clippingState||null;c.value=x,x=u(b,p,y,m);for(let v=0;v!==y;++v)x[v]=e[v];h.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,p,m,b){let g=d!==null?d.length:0,f=null;if(g!==0){if(f=c.value,b!==!0||f===null){let h=m+g*4,w=p.matrixWorldInverse;o.getNormalMatrix(w),(f===null||f.length<h)&&(f=new Float32Array(h));for(let y=0,x=m;y!==g;++y,x+=4)a.copy(d[y]).applyMatrix4(w,o),a.normal.toArray(f,x),f[x+3]=a.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,f}}function zd(i){let t=new WeakMap;function e(a,o){return o===Fr?a.mapping=$n:o===Or&&(a.mapping=mi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fr||o===Or)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ms(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var jn=4,bc=[.125,.215,.35,.446,.526,.582],yi=20,kd=256,Ps=new bs,Sc=new jt,Ho=null,Go=0,Wo=0,Xo=!1,Vd=new G,Ea=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Vd}=r;Ho=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ac(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Ho,Go,Wo),this._renderer.xr.enabled=Xo,t.scissorTest=!1,Zi(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$n||t.mapping===mi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ho=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Me,minFilter:Me,generateMipmaps:!1,type:wn,format:He,colorSpace:fi,depthBuffer:!1},s=wc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wc(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Hd(r)),this._blurMaterial=Wd(r,t,e),this._ggxMaterial=Gd(r,t,e)}return s}_compileMaterial(t){let e=new Oe(new rn,t);this._renderer.compile(e,Ps)}_sceneToCubeUV(t,e,n,s,r){let c=new Ue(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,m=d.toneMapping;d.getClearColor(Sc),d.toneMapping=fn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Oe(new Hi,new hs({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,f=g.material,h=!1,w=t.background;w?w.isColor&&(f.color.copy(w),t.background=null,h=!0):(f.color.copy(Sc),h=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let v=this._cubeSize;Zi(s,x*v,y>2?v:0,v,v),d.setRenderTarget(s),h&&d.render(g,c),d.render(t,c)}d.toneMapping=m,d.autoClear=p,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===$n||t.mapping===mi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ac());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Zi(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ps)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),p=0+l*1.25,m=d*p,{_lodMax:b}=this,g=this._sizeLods[n],f=3*g*(n>b-jn?n-b+jn:0),h=4*(this._cubeSize-g);c.envMap.value=t.texture,c.roughness.value=m,c.mipInt.value=b-e,Zi(r,f,h,3*g,2*g),s.setRenderTarget(r),s.render(o,Ps),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=b-n,Zi(t,f,h,3*g,2*g),s.setRenderTarget(t),s.render(o,Ps)}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Pt("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[s];d.material=l;let p=l.uniforms,m=this._sizeLods[n]-1,b=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*yi-1),g=r/b,f=isFinite(r)?1+Math.floor(u*g):yi;f>yi&&Dt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${yi}`);let h=[],w=0;for(let A=0;A<yi;++A){let R=A/g,_=Math.exp(-R*R/2);h.push(_),A===0?w+=_:A<f&&(w+=2*_)}for(let A=0;A<h.length;A++)h[A]=h[A]/w;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=h,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:y}=this;p.dTheta.value=b,p.mipInt.value=y-n;let x=this._sizeLods[s],v=3*x*(s>y-jn?s-y+jn:0),T=4*(this._cubeSize-x);Zi(e,v,T,3*x,2*x),c.setRenderTarget(e),c.render(d,Ps)}};function Hd(i){let t=[],e=[],n=[],s=i,r=i-jn+1+bc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-jn?c=bc[a-i+jn-1]:a===0&&(c=0),e.push(c);let l=1/(o-2),u=-l,d=1+l,p=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,b=6,g=3,f=2,h=1,w=new Float32Array(g*b*m),y=new Float32Array(f*b*m),x=new Float32Array(h*b*m);for(let T=0;T<m;T++){let A=T%3*2/3-1,R=T>2?0:-1,_=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];w.set(_,g*b*T),y.set(p,f*b*T);let S=[T,T,T,T,T,T];x.set(S,h*b*T)}let v=new rn;v.setAttribute("position",new me(w,g)),v.setAttribute("uv",new me(y,f)),v.setAttribute("faceIndex",new me(x,h)),n.push(new Oe(v,null)),s>jn&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function wc(i,t,e){let n=new Ze(i,t,e);return n.texture.mapping=ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zi(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Gd(i,t,e){return new Be({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:kd,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ra(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Wd(i,t,e){let n=new Float32Array(yi),s=new G(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ra(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Ac(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ra(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Tc(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ra(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Ra(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Xd(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Fr||c===Or,u=c===$n||c===mi;if(l||u){let d=t.get(o),p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Ea(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let m=o.image;return l&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new Ea(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function qd(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zi("WebGLRenderer: "+n+" extension not supported."),s}}}function Yd(i,t,e,n){let s={},r=new WeakMap;function a(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let b in p.attributes)t.remove(p.attributes[b]);p.removeEventListener("dispose",a),delete s[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function c(d){let p=d.attributes;for(let m in p)t.update(p[m],i.ARRAY_BUFFER)}function l(d){let p=[],m=d.index,b=d.attributes.position,g=0;if(m!==null){let w=m.array;g=m.version;for(let y=0,x=w.length;y<x;y+=3){let v=w[y+0],T=w[y+1],A=w[y+2];p.push(v,T,T,A,A,v)}}else if(b!==void 0){let w=b.array;g=b.version;for(let y=0,x=w.length/3-1;y<x;y+=3){let v=y+0,T=y+1,A=y+2;p.push(v,T,T,A,A,v)}}else return;let f=new(Fo(p)?fs:us)(p,1);f.version=g;let h=r.get(d);h&&t.remove(h),r.set(d,f)}function u(d){let p=r.get(d);if(p){let m=d.index;m!==null&&p.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function Zd(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,m){i.drawElements(n,m,r,p*a),e.update(m,n,1)}function l(p,m,b){b!==0&&(i.drawElementsInstanced(n,m,r,p*a,b),e.update(m,n,b))}function u(p,m,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,b);let f=0;for(let h=0;h<b;h++)f+=m[h];e.update(f,n,1)}function d(p,m,b,g){if(b===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let h=0;h<p.length;h++)l(p[h]/a,m[h],g[h]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,g,0,b);let h=0;for(let w=0;w<b;w++)h+=m[w]*g[w];e.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Jd(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $d(i,t,e){let n=new WeakMap,s=new zt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,p=n.get(o);if(p===void 0||p.count!==d){let _=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",_)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],y=0;m===!0&&(y=1),b===!0&&(y=2),g===!0&&(y=3);let x=o.attributes.position.count*y,v=1;x>t.maxTextureSize&&(v=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*v*4*d),A=new ls(T,x,v,d);A.type=Ke,A.needsUpdate=!0;let R=y*4;for(let S=0;S<d;S++){let P=f[S],F=h[S],C=w[S],L=x*v*4*S;for(let U=0;U<P.count;U++){let D=U*R;m===!0&&(s.fromBufferAttribute(P,U),T[L+D+0]=s.x,T[L+D+1]=s.y,T[L+D+2]=s.z,T[L+D+3]=0),b===!0&&(s.fromBufferAttribute(F,U),T[L+D+4]=s.x,T[L+D+5]=s.y,T[L+D+6]=s.z,T[L+D+7]=0),g===!0&&(s.fromBufferAttribute(C,U),T[L+D+8]=s.x,T[L+D+9]=s.y,T[L+D+10]=s.z,T[L+D+11]=C.itemSize===4?s.w:1)}}p={count:d,texture:A,size:new se(x,v)},n.set(o,p),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];let b=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",b),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Kd(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var jd={[yo]:"LINEAR_TONE_MAPPING",[Mo]:"REINHARD_TONE_MAPPING",[bo]:"CINEON_TONE_MAPPING",[So]:"ACES_FILMIC_TONE_MAPPING",[Ao]:"AGX_TONE_MAPPING",[To]:"NEUTRAL_TONE_MAPPING",[wo]:"CUSTOM_TONE_MAPPING"};function Qd(i,t,e,n,s){let r=new Ze(t,e,{type:i,depthBuffer:n,stencilBuffer:s}),a=new Ze(t,e,{type:wn,depthBuffer:!1,stencilBuffer:!1}),o=new rn;o.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new tn([0,2,0,0,2,0],2));let c=new gr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new Oe(o,c),u=new bs(-1,1,1,-1,0,1),d=null,p=null,m=!1,b,g=null,f=[],h=!1;this.setSize=function(w,y){r.setSize(w,y),a.setSize(w,y);for(let x=0;x<f.length;x++){let v=f[x];v.setSize&&v.setSize(w,y)}},this.setEffects=function(w){f=w,h=f.length>0&&f[0].isRenderPass===!0;let y=r.width,x=r.height;for(let v=0;v<f.length;v++){let T=f[v];T.setSize&&T.setSize(y,x)}},this.begin=function(w,y){if(m||w.toneMapping===fn&&f.length===0)return!1;if(g=y,y!==null){let x=y.width,v=y.height;(r.width!==x||r.height!==v)&&this.setSize(x,v)}return h===!1&&w.setRenderTarget(r),b=w.toneMapping,w.toneMapping=fn,!0},this.hasRenderPass=function(){return h},this.end=function(w,y){w.toneMapping=b,m=!0;let x=r,v=a;for(let T=0;T<f.length;T++){let A=f[T];if(A.enabled!==!1&&(A.render(w,v,x,y),A.needsSwap!==!1)){let R=x;x=v,v=R}}if(d!==w.outputColorSpace||p!==w.toneMapping){d=w.outputColorSpace,p=w.toneMapping,c.defines={},Zt.getTransfer(d)===te&&(c.defines.SRGB_TRANSFER="");let T=jd[p];T&&(c.defines[T]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(g),w.render(l,u),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),c.dispose()}}var Xc=new Ce,Zo=new Yn(1,1),qc=new ls,Yc=new fr,Zc=new ps,Ec=[],Cc=[],Rc=new Float32Array(16),Ic=new Float32Array(9),Pc=new Float32Array(4);function $i(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ec[s];if(r===void 0&&(r=new Float32Array(s),Ec[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ia(i,t){let e=Cc[t];e===void 0&&(e=new Int32Array(t),Cc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function sp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Pc.set(n),i.uniformMatrix2fv(this.addr,!1,Pc),Se(e,n)}}function rp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Ic.set(n),i.uniformMatrix3fv(this.addr,!1,Ic),Se(e,n)}}function ap(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Rc.set(n),i.uniformMatrix4fv(this.addr,!1,Rc),Se(e,n)}}function op(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function up(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function mp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zo.compareFunction=e.isReversedDepthBuffer()?wa:Sa,r=Zo):r=Xc,e.setTexture2D(t||r,s)}function gp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yc,s)}function _p(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Zc,s)}function xp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qc,s)}function vp(i){switch(i){case 5126:return tp;case 35664:return ep;case 35665:return np;case 35666:return ip;case 35674:return sp;case 35675:return rp;case 35676:return ap;case 5124:case 35670:return op;case 35667:case 35671:return lp;case 35668:case 35672:return cp;case 35669:case 35673:return hp;case 5125:return up;case 36294:return fp;case 36295:return dp;case 36296:return pp;case 35678:case 36198:case 36298:case 36306:case 35682:return mp;case 35679:case 36299:case 36307:return gp;case 35680:case 36300:case 36308:case 36293:return _p;case 36289:case 36303:case 36311:case 36292:return xp}}function yp(i,t){i.uniform1fv(this.addr,t)}function Mp(i,t){let e=$i(t,this.size,2);i.uniform2fv(this.addr,e)}function bp(i,t){let e=$i(t,this.size,3);i.uniform3fv(this.addr,e)}function Sp(i,t){let e=$i(t,this.size,4);i.uniform4fv(this.addr,e)}function wp(i,t){let e=$i(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ap(i,t){let e=$i(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Tp(i,t){let e=$i(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ep(i,t){i.uniform1iv(this.addr,t)}function Cp(i,t){i.uniform2iv(this.addr,t)}function Rp(i,t){i.uniform3iv(this.addr,t)}function Ip(i,t){i.uniform4iv(this.addr,t)}function Pp(i,t){i.uniform1uiv(this.addr,t)}function Lp(i,t){i.uniform2uiv(this.addr,t)}function Dp(i,t){i.uniform3uiv(this.addr,t)}function Up(i,t){i.uniform4uiv(this.addr,t)}function Np(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Zo:a=Xc;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Fp(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yc,r[a])}function Op(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Zc,r[a])}function Bp(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qc,r[a])}function zp(i){switch(i){case 5126:return yp;case 35664:return Mp;case 35665:return bp;case 35666:return Sp;case 35674:return wp;case 35675:return Ap;case 35676:return Tp;case 5124:case 35670:return Ep;case 35667:case 35671:return Cp;case 35668:case 35672:return Rp;case 35669:case 35673:return Ip;case 5125:return Pp;case 36294:return Lp;case 36295:return Dp;case 36296:return Up;case 35678:case 36198:case 36298:case 36306:case 35682:return Np;case 35679:case 36299:case 36307:return Fp;case 35680:case 36300:case 36308:case 36293:return Op;case 36289:case 36303:case 36311:case 36292:return Bp}}var Jo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vp(e.type)}},$o=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zp(e.type)}},Ko=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},qo=/(\w+)(\])?(\[|\.)?/g;function Lc(i,t){i.seq.push(t),i.map[t.id]=t}function kp(i,t,e){let n=i.name,s=n.length;for(qo.lastIndex=0;;){let r=qo.exec(n),a=qo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Lc(e,l===void 0?new Jo(o,i,t):new $o(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Ko(o),Lc(e,d)),e=d}}}var Ji=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);kp(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Dc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Vp=37297,Hp=0;function Gp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Uc=new Bt;function Wp(i){Zt._getMatrix(Uc,Zt.workingColorSpace,i);let t=`mat3( ${Uc.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case rs:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Gp(i.getShaderSource(t),o)}else return r}function Xp(i,t){let e=Wp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var qp={[yo]:"Linear",[Mo]:"Reinhard",[bo]:"Cineon",[So]:"ACESFilmic",[Ao]:"AgX",[To]:"Neutral",[wo]:"Custom"};function Yp(i,t){let e=qp[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ta=new G;function Zp(){Zt.getLuminanceCoefficients(Ta);let i=Ta.x.toFixed(4),t=Ta.y.toFixed(4),e=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function $p(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ds(i){return i!==""}function Fc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Oc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jp=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(i){return i.replace(jp,tm)}var Qp=new Map;function tm(i,t){let e=kt[t];if(e===void 0){let n=Qp.get(t);if(n!==void 0)e=kt[n],Dt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return jo(e)}var em=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bc(i){return i.replace(em,nm)}function nm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var im={[Ss]:"SHADOWMAP_TYPE_PCF",[Xi]:"SHADOWMAP_TYPE_VSM"};function sm(i){return im[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rm={[$n]:"ENVMAP_TYPE_CUBE",[mi]:"ENVMAP_TYPE_CUBE",[ws]:"ENVMAP_TYPE_CUBE_UV"};function am(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":rm[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var om={[mi]:"ENVMAP_MODE_REFRACTION"};function lm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":om[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cm={[vo]:"ENVMAP_BLENDING_MULTIPLY",[rc]:"ENVMAP_BLENDING_MIX",[ac]:"ENVMAP_BLENDING_ADD"};function hm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cm[i.combine]||"ENVMAP_BLENDING_NONE"}function um(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function fm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=sm(e),l=am(e),u=lm(e),d=hm(e),p=um(e),m=Jp(e),b=$p(r),g=s.createProgram(),f,h,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(Ds).join(`
`),f.length>0&&(f+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(Ds).join(`
`),h.length>0&&(h+=`
`)):(f=[zc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),h=[zc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fn?"#define TONE_MAPPING":"",e.toneMapping!==fn?kt.tonemapping_pars_fragment:"",e.toneMapping!==fn?Yp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,Xp("linearToOutputTexel",e.outputColorSpace),Zp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),a=jo(a),a=Fc(a,e),a=Oc(a,e),o=jo(o),o=Fc(o,e),o=Oc(o,e),a=Bc(a),o=Bc(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,h=["#define varying in",e.glslVersion===No?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===No?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=w+f+a,x=w+h+o,v=Dc(s,s.VERTEX_SHADER,y),T=Dc(s,s.FRAGMENT_SHADER,x);s.attachShader(g,v),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",C=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(T)||"",U=F.trim(),D=C.trim(),B=L.trim(),V=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,T);else{let Z=Nc(s,v,"vertex"),K=Nc(s,T,"fragment");Pt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+Z+`
`+K)}else U!==""?Dt("WebGLProgram: Program Info Log:",U):(D===""||B==="")&&(q=!1);q&&(P.diagnostics={runnable:V,programLog:U,vertexShader:{log:D,prefix:f},fragmentShader:{log:B,prefix:h}})}s.deleteShader(v),s.deleteShader(T),R=new Ji(s,g),_=Kp(s,g)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,Vp)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hp++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=T,this}var dm=0,Qo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tl(t),e.set(t,n)),n}},tl=class{constructor(t){this.id=dm++,this.code=t,this.usedTimes=0}};function pm(i,t,e,n,s,r,a){let o=new cs,c=new Qo,l=new Set,u=[],d=new Map,p=s.logarithmicDepthBuffer,m=s.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,S,P,F,C){let L=F.fog,U=C.geometry,D=_.isMeshStandardMaterial?F.environment:null,B=(_.isMeshStandardMaterial?e:t).get(_.envMap||D),V=B&&B.mapping===ws?B.image.height:null,q=b[_.type];_.precision!==null&&(m=s.getMaxPrecision(_.precision),m!==_.precision&&Dt("WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));let Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,K=Z!==void 0?Z.length:0,et=0;U.morphAttributes.position!==void 0&&(et=1),U.morphAttributes.normal!==void 0&&(et=2),U.morphAttributes.color!==void 0&&(et=3);let _t,Tt,Ft,J;if(q){let ne=Tn[q];_t=ne.vertexShader,Tt=ne.fragmentShader}else _t=_.vertexShader,Tt=_.fragmentShader,c.update(_),Ft=c.getVertexShaderID(_),J=c.getFragmentShaderID(_);let Q=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),St=C.isInstancedMesh===!0,rt=C.isBatchedMesh===!0,Xt=!!_.map,ge=!!_.matcap,Wt=!!B,Kt=!!_.aoMap,ee=!!_.lightMap,Vt=!!_.bumpMap,_e=!!_.normalMap,N=!!_.displacementMap,xe=!!_.emissiveMap,Qt=!!_.metalnessMap,le=!!_.roughnessMap,Mt=_.anisotropy>0,I=_.clearcoat>0,M=_.dispersion>0,z=_.iridescence>0,$=_.sheen>0,tt=_.transmission>0,Y=Mt&&!!_.anisotropyMap,wt=I&&!!_.clearcoatMap,ot=I&&!!_.clearcoatNormalMap,yt=I&&!!_.clearcoatRoughnessMap,Lt=z&&!!_.iridescenceMap,it=z&&!!_.iridescenceThicknessMap,ct=$&&!!_.sheenColorMap,vt=$&&!!_.sheenRoughnessMap,bt=!!_.specularMap,lt=!!_.specularColorMap,Ht=!!_.specularIntensityMap,O=tt&&!!_.transmissionMap,dt=tt&&!!_.thicknessMap,st=!!_.gradientMap,mt=!!_.alphaMap,nt=_.alphaTest>0,j=!!_.alphaHash,at=!!_.extensions,Ot=fn;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let ce={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:_t,fragmentShader:Tt,defines:_.defines,customVertexShaderID:Ft,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:rt,batchingColor:rt&&C._colorsTexture!==null,instancing:St,instancingColor:St&&C.instanceColor!==null,instancingMorph:St&&C.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:fi,alphaToCoverage:!!_.alphaToCoverage,map:Xt,matcap:ge,envMap:Wt,envMapMode:Wt&&B.mapping,envMapCubeUVHeight:V,aoMap:Kt,lightMap:ee,bumpMap:Vt,normalMap:_e,displacementMap:N,emissiveMap:xe,normalMapObjectSpace:_e&&_.normalMapType===hc,normalMapTangentSpace:_e&&_.normalMapType===cc,metalnessMap:Qt,roughnessMap:le,anisotropy:Mt,anisotropyMap:Y,clearcoat:I,clearcoatMap:wt,clearcoatNormalMap:ot,clearcoatRoughnessMap:yt,dispersion:M,iridescence:z,iridescenceMap:Lt,iridescenceThicknessMap:it,sheen:$,sheenColorMap:ct,sheenRoughnessMap:vt,specularMap:bt,specularColorMap:lt,specularIntensityMap:Ht,transmission:tt,transmissionMap:O,thicknessMap:dt,gradientMap:st,opaque:_.transparent===!1&&_.blending===hi&&_.alphaToCoverage===!1,alphaMap:mt,alphaTest:nt,alphaHash:j,combine:_.combine,mapUv:Xt&&g(_.map.channel),aoMapUv:Kt&&g(_.aoMap.channel),lightMapUv:ee&&g(_.lightMap.channel),bumpMapUv:Vt&&g(_.bumpMap.channel),normalMapUv:_e&&g(_.normalMap.channel),displacementMapUv:N&&g(_.displacementMap.channel),emissiveMapUv:xe&&g(_.emissiveMap.channel),metalnessMapUv:Qt&&g(_.metalnessMap.channel),roughnessMapUv:le&&g(_.roughnessMap.channel),anisotropyMapUv:Y&&g(_.anisotropyMap.channel),clearcoatMapUv:wt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ot&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:vt&&g(_.sheenRoughnessMap.channel),specularMapUv:bt&&g(_.specularMap.channel),specularColorMapUv:lt&&g(_.specularColorMap.channel),specularIntensityMapUv:Ht&&g(_.specularIntensityMap.channel),transmissionMapUv:O&&g(_.transmissionMap.channel),thicknessMapUv:dt&&g(_.thicknessMap.channel),alphaMapUv:mt&&g(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_e||Mt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Xt||mt),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:pt,skinning:C.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:et,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Xt&&_.map.isVideoTexture===!0&&Zt.getTransfer(_.map.colorSpace)===te,decodeVideoTextureEmissive:xe&&_.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(_.emissiveMap.colorSpace)===te,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ie,flipSided:_.side===Re,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:at&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&_.extensions.multiDraw===!0||rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function h(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(w(S,_),y(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function w(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function y(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),_.push(o.mask)}function x(_){let S=b[_.type],P;if(S){let F=Tn[S];P=yc.clone(F.uniforms)}else P=_.uniforms;return P}function v(_,S){let P=d.get(S);return P!==void 0?++P.usedTimes:(P=new fm(i,S,_,r),u.push(P),d.set(S,P)),P}function T(_){if(--_.usedTimes===0){let S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),d.delete(_.cacheKey),_.destroy()}}function A(_){c.remove(_)}function R(){c.dispose()}return{getParameters:f,getProgramCacheKey:h,getUniforms:x,acquireProgram:v,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:R}}function mm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function gm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function kc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,p,m,b,g,f){let h=i[t];return h===void 0?(h={id:d.id,object:d,geometry:p,material:m,groupOrder:b,renderOrder:d.renderOrder,z:g,group:f},i[t]=h):(h.id=d.id,h.object=d,h.geometry=p,h.material=m,h.groupOrder=b,h.renderOrder=d.renderOrder,h.z=g,h.group=f),t++,h}function o(d,p,m,b,g,f){let h=a(d,p,m,b,g,f);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):e.push(h)}function c(d,p,m,b,g,f){let h=a(d,p,m,b,g,f);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):e.unshift(h)}function l(d,p){e.length>1&&e.sort(d||gm),n.length>1&&n.sort(p||kc),s.length>1&&s.sort(p||kc)}function u(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function _m(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Vc,i.set(n,[a])):s>=r.length?(a=new Vc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function xm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new jt};break;case"SpotLight":e={position:new G,direction:new G,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function vm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ym=0;function Mm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bm(i){let t=new xm,e=vm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new fe,a=new fe;function o(l){let u=0,d=0,p=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let m=0,b=0,g=0,f=0,h=0,w=0,y=0,x=0,v=0,T=0,A=0;l.sort(Mm);for(let _=0,S=l.length;_<S;_++){let P=l[_],F=P.color,C=P.intensity,L=P.distance,U=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===gi?U=P.shadow.map.texture:U=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=F.r*C,d+=F.g*C,p+=F.b*C;else if(P.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(P.sh.coefficients[D],C);A++}else if(P.isDirectionalLight){let D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,V=e.get(P);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=D,m++}else if(P.isSpotLight){let D=t.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(F).multiplyScalar(C),D.distance=L,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[g]=D;let B=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,B.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[g]=B.matrix,P.castShadow){let V=e.get(P);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,n.spotShadow[g]=V,n.spotShadowMap[g]=U,x++}g++}else if(P.isRectAreaLight){let D=t.get(P);D.color.copy(F).multiplyScalar(C),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[f]=D,f++}else if(P.isPointLight){let D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){let B=P.shadow,V=e.get(P);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,V.shadowCameraNear=B.camera.near,V.shadowCameraFar=B.camera.far,n.pointShadow[b]=V,n.pointShadowMap[b]=U,n.pointShadowMatrix[b]=P.shadow.matrix,y++}n.point[b]=D,b++}else if(P.isHemisphereLight){let D=t.get(P);D.skyColor.copy(P.color).multiplyScalar(C),D.groundColor.copy(P.groundColor).multiplyScalar(C),n.hemi[h]=D,h++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=p;let R=n.hash;(R.directionalLength!==m||R.pointLength!==b||R.spotLength!==g||R.rectAreaLength!==f||R.hemiLength!==h||R.numDirectionalShadows!==w||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==v||R.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=f,n.point.length=b,n.hemi.length=h,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,R.directionalLength=m,R.pointLength=b,R.spotLength=g,R.rectAreaLength=f,R.hemiLength=h,R.numDirectionalShadows=w,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=v,R.numLightProbes=A,n.version=ym++)}function c(l,u){let d=0,p=0,m=0,b=0,g=0,f=u.matrixWorldInverse;for(let h=0,w=l.length;h<w;h++){let y=l[h];if(y.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(f),d++}else if(y.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(f),m++}else if(y.isRectAreaLight){let x=n.rectArea[b];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let x=n.point[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){let x=n.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(f),g++}}}return{setup:o,setupView:c,state:n}}function Hc(i){let t=new bm(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Sm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Hc(i),t.set(s,[o])):r>=a.length?(o=new Hc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var wm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Am=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Tm=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Em=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Gc=new fe,Ls=new G,Yo=new G;function Cm(i,t,e){let n=new _s,s=new se,r=new se,a=new zt,o=new _r,c=new xr,l={},u=e.maxTextureSize,d={[en]:Re,[Re]:en,[Ie]:Ie},p=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:wm,fragmentShader:Am}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let b=new rn;b.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Oe(b,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let h=this.type;this.render=function(T,A,R){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;T.type===kl&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),T.type=Ss);let _=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(bn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let C=h!==this.type;C&&A.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=T.length;L<U;L++){let D=T[L],B=D.shadow;if(B===void 0){Dt("WebGLShadowMap:",D,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let V=B.getFrameExtents();if(s.multiply(V),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,B.mapSize.y=r.y)),B.map===null||C===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Xi){if(D.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ze(s.x,s.y,{format:gi,type:wn,minFilter:Me,magFilter:Me,generateMipmaps:!1}),B.map.texture.name=D.name+".shadowMap",B.map.depthTexture=new Yn(s.x,s.y,Ke),B.map.depthTexture.name=D.name+".shadowMapDepth",B.map.depthTexture.format=Mn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ee,B.map.depthTexture.magFilter=Ee}else{D.isPointLight?(B.map=new ms(s.x),B.map.depthTexture=new mr(s.x,dn)):(B.map=new Ze(s.x,s.y),B.map.depthTexture=new Yn(s.x,s.y,dn)),B.map.depthTexture.name=D.name+".shadowMap",B.map.depthTexture.format=Mn;let Z=i.state.buffers.depth.getReversed();this.type===Ss?(B.map.depthTexture.compareFunction=Z?wa:Sa,B.map.depthTexture.minFilter=Me,B.map.depthTexture.magFilter=Me):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ee,B.map.depthTexture.magFilter=Ee)}B.camera.updateProjectionMatrix()}let q=B.map.isWebGLCubeRenderTarget?6:1;for(let Z=0;Z<q;Z++){if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(B.map),i.clear());let K=B.getViewport(Z);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(a)}if(D.isPointLight){let K=B.camera,et=B.matrix,_t=D.distance||K.far;_t!==K.far&&(K.far=_t,K.updateProjectionMatrix()),Ls.setFromMatrixPosition(D.matrixWorld),K.position.copy(Ls),Yo.copy(K.position),Yo.add(Tm[Z]),K.up.copy(Em[Z]),K.lookAt(Yo),K.updateMatrixWorld(),et.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Gc.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Gc,K.coordinateSystem,K.reversedDepth)}else B.updateMatrices(D);n=B.getFrustum(),x(A,R,B.camera,D,this.type)}B.isPointLightShadow!==!0&&this.type===Xi&&w(B,R),B.needsUpdate=!1}h=this.type,f.needsUpdate=!1,i.setRenderTarget(_,S,P)};function w(T,A){let R=t.update(g);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ze(s.x,s.y,{format:gi,type:wn})),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,R,p,g,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,R,m,g,null)}function y(T,A,R,_){let S=null,P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)S=P;else if(S=R.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let F=S.uuid,C=A.uuid,L=l[F];L===void 0&&(L={},l[F]=L);let U=L[C];U===void 0&&(U=S.clone(),L[C]=U,A.addEventListener("dispose",v)),S=U}if(S.visible=A.visible,S.wireframe=A.wireframe,_===Xi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:d[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=i.properties.get(S);F.light=R}return S}function x(T,A,R,_,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Xi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let C=t.update(T),L=T.material;if(Array.isArray(L)){let U=C.groups;for(let D=0,B=U.length;D<B;D++){let V=U[D],q=L[V.materialIndex];if(q&&q.visible){let Z=y(T,q,_,S);T.onBeforeShadow(i,T,A,R,C,Z,V),i.renderBufferDirect(R,null,C,Z,T,V),T.onAfterShadow(i,T,A,R,C,Z,V)}}}else if(L.visible){let U=y(T,L,_,S);T.onBeforeShadow(i,T,A,R,C,U,null),i.renderBufferDirect(R,null,C,U,T,null),T.onAfterShadow(i,T,A,R,C,U,null)}}let F=T.children;for(let C=0,L=F.length;C<L;C++)x(F[C],A,R,_,S)}function v(T){T.target.removeEventListener("dispose",v);for(let R in l){let _=l[R],S=T.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}var Rm={[Rr]:Ir,[Pr]:Ur,[Lr]:Nr,[ui]:Dr,[Ir]:Rr,[Ur]:Pr,[Nr]:Lr,[Dr]:ui};function Im(i,t){function e(){let O=!1,dt=new zt,st=null,mt=new zt(0,0,0,0);return{setMask:function(nt){st!==nt&&!O&&(i.colorMask(nt,nt,nt,nt),st=nt)},setLocked:function(nt){O=nt},setClear:function(nt,j,at,Ot,ce){ce===!0&&(nt*=Ot,j*=Ot,at*=Ot),dt.set(nt,j,at,Ot),mt.equals(dt)===!1&&(i.clearColor(nt,j,at,Ot),mt.copy(dt))},reset:function(){O=!1,st=null,mt.set(-1,0,0,0)}}}function n(){let O=!1,dt=!1,st=null,mt=null,nt=null;return{setReversed:function(j){if(dt!==j){let at=t.get("EXT_clip_control");j?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),dt=j;let Ot=nt;nt=null,this.setClear(Ot)}},getReversed:function(){return dt},setTest:function(j){j?Q(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(j){st!==j&&!O&&(i.depthMask(j),st=j)},setFunc:function(j){if(dt&&(j=Rm[j]),mt!==j){switch(j){case Rr:i.depthFunc(i.NEVER);break;case Ir:i.depthFunc(i.ALWAYS);break;case Pr:i.depthFunc(i.LESS);break;case ui:i.depthFunc(i.LEQUAL);break;case Lr:i.depthFunc(i.EQUAL);break;case Dr:i.depthFunc(i.GEQUAL);break;case Ur:i.depthFunc(i.GREATER);break;case Nr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=j}},setLocked:function(j){O=j},setClear:function(j){nt!==j&&(dt&&(j=1-j),i.clearDepth(j),nt=j)},reset:function(){O=!1,st=null,mt=null,nt=null,dt=!1}}}function s(){let O=!1,dt=null,st=null,mt=null,nt=null,j=null,at=null,Ot=null,ce=null;return{setTest:function(ne){O||(ne?Q(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(ne){dt!==ne&&!O&&(i.stencilMask(ne),dt=ne)},setFunc:function(ne,_n,Cn){(st!==ne||mt!==_n||nt!==Cn)&&(i.stencilFunc(ne,_n,Cn),st=ne,mt=_n,nt=Cn)},setOp:function(ne,_n,Cn){(j!==ne||at!==_n||Ot!==Cn)&&(i.stencilOp(ne,_n,Cn),j=ne,at=_n,Ot=Cn)},setLocked:function(ne){O=ne},setClear:function(ne){ce!==ne&&(i.clearStencil(ne),ce=ne)},reset:function(){O=!1,dt=null,st=null,mt=null,nt=null,j=null,at=null,Ot=null,ce=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},d={},p=new WeakMap,m=[],b=null,g=!1,f=null,h=null,w=null,y=null,x=null,v=null,T=null,A=new jt(0,0,0),R=0,_=!1,S=null,P=null,F=null,C=null,L=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,B=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(V)[1]),D=B>=1):V.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),D=B>=2);let q=null,Z={},K=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),_t=new zt().fromArray(K),Tt=new zt().fromArray(et);function Ft(O,dt,st,mt){let nt=new Uint8Array(4),j=i.createTexture();i.bindTexture(O,j),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<st;at++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(dt+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return j}let J={};J[i.TEXTURE_2D]=Ft(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(ui),Vt(!1),_e(mo),Q(i.CULL_FACE),Kt(bn);function Q(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function pt(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function St(O,dt){return d[O]!==dt?(i.bindFramebuffer(O,dt),d[O]=dt,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=dt),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function rt(O,dt){let st=m,mt=!1;if(O){st=p.get(dt),st===void 0&&(st=[],p.set(dt,st));let nt=O.textures;if(st.length!==nt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let j=0,at=nt.length;j<at;j++)st[j]=i.COLOR_ATTACHMENT0+j;st.length=nt.length,mt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,mt=!0);mt&&i.drawBuffers(st)}function Xt(O){return b!==O?(i.useProgram(O),b=O,!0):!1}let ge={[Xn]:i.FUNC_ADD,[Hl]:i.FUNC_SUBTRACT,[Gl]:i.FUNC_REVERSE_SUBTRACT};ge[Wl]=i.MIN,ge[Xl]=i.MAX;let Wt={[ql]:i.ZERO,[Yl]:i.ONE,[Zl]:i.SRC_COLOR,[sr]:i.SRC_ALPHA,[tc]:i.SRC_ALPHA_SATURATE,[jl]:i.DST_COLOR,[$l]:i.DST_ALPHA,[Jl]:i.ONE_MINUS_SRC_COLOR,[rr]:i.ONE_MINUS_SRC_ALPHA,[Ql]:i.ONE_MINUS_DST_COLOR,[Kl]:i.ONE_MINUS_DST_ALPHA,[ec]:i.CONSTANT_COLOR,[nc]:i.ONE_MINUS_CONSTANT_COLOR,[ic]:i.CONSTANT_ALPHA,[sc]:i.ONE_MINUS_CONSTANT_ALPHA};function Kt(O,dt,st,mt,nt,j,at,Ot,ce,ne){if(O===bn){g===!0&&(pt(i.BLEND),g=!1);return}if(g===!1&&(Q(i.BLEND),g=!0),O!==Vl){if(O!==f||ne!==_){if((h!==Xn||x!==Xn)&&(i.blendEquation(i.FUNC_ADD),h=Xn,x=Xn),ne)switch(O){case hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case go:i.blendFunc(i.ONE,i.ONE);break;case _o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pt("WebGLState: Invalid blending: ",O);break}else switch(O){case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _o:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xo:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",O);break}w=null,y=null,v=null,T=null,A.set(0,0,0),R=0,f=O,_=ne}return}nt=nt||dt,j=j||st,at=at||mt,(dt!==h||nt!==x)&&(i.blendEquationSeparate(ge[dt],ge[nt]),h=dt,x=nt),(st!==w||mt!==y||j!==v||at!==T)&&(i.blendFuncSeparate(Wt[st],Wt[mt],Wt[j],Wt[at]),w=st,y=mt,v=j,T=at),(Ot.equals(A)===!1||ce!==R)&&(i.blendColor(Ot.r,Ot.g,Ot.b,ce),A.copy(Ot),R=ce),f=O,_=!1}function ee(O,dt){O.side===Ie?pt(i.CULL_FACE):Q(i.CULL_FACE);let st=O.side===Re;dt&&(st=!st),Vt(st),O.blending===hi&&O.transparent===!1?Kt(bn):Kt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let mt=O.stencilWrite;o.setTest(mt),mt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),xe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function _e(O){O!==Bl?(Q(i.CULL_FACE),O!==P&&(O===mo?i.cullFace(i.BACK):O===zl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),P=O}function N(O){O!==F&&(D&&i.lineWidth(O),F=O)}function xe(O,dt,st){O?(Q(i.POLYGON_OFFSET_FILL),(C!==dt||L!==st)&&(i.polygonOffset(dt,st),C=dt,L=st)):pt(i.POLYGON_OFFSET_FILL)}function Qt(O){O?Q(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function le(O){O===void 0&&(O=i.TEXTURE0+U-1),q!==O&&(i.activeTexture(O),q=O)}function Mt(O,dt,st){st===void 0&&(q===null?st=i.TEXTURE0+U-1:st=q);let mt=Z[st];mt===void 0&&(mt={type:void 0,texture:void 0},Z[st]=mt),(mt.type!==O||mt.texture!==dt)&&(q!==st&&(i.activeTexture(st),q=st),i.bindTexture(O,dt||J[O]),mt.type=O,mt.texture=dt)}function I(){let O=Z[q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(O){Pt("WebGLState:",O)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(O){Pt("WebGLState:",O)}}function $(){try{i.texSubImage2D(...arguments)}catch(O){Pt("WebGLState:",O)}}function tt(){try{i.texSubImage3D(...arguments)}catch(O){Pt("WebGLState:",O)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Pt("WebGLState:",O)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Pt("WebGLState:",O)}}function ot(){try{i.texStorage2D(...arguments)}catch(O){Pt("WebGLState:",O)}}function yt(){try{i.texStorage3D(...arguments)}catch(O){Pt("WebGLState:",O)}}function Lt(){try{i.texImage2D(...arguments)}catch(O){Pt("WebGLState:",O)}}function it(){try{i.texImage3D(...arguments)}catch(O){Pt("WebGLState:",O)}}function ct(O){_t.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),_t.copy(O))}function vt(O){Tt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Tt.copy(O))}function bt(O,dt){let st=l.get(dt);st===void 0&&(st=new WeakMap,l.set(dt,st));let mt=st.get(O);mt===void 0&&(mt=i.getUniformBlockIndex(dt,O.name),st.set(O,mt))}function lt(O,dt){let mt=l.get(dt).get(O);c.get(dt)!==mt&&(i.uniformBlockBinding(dt,mt,O.__bindingPointIndex),c.set(dt,mt))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},q=null,Z={},d={},p=new WeakMap,m=[],b=null,g=!1,f=null,h=null,w=null,y=null,x=null,v=null,T=null,A=new jt(0,0,0),R=0,_=!1,S=null,P=null,F=null,C=null,L=null,_t.set(0,0,i.canvas.width,i.canvas.height),Tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:pt,bindFramebuffer:St,drawBuffers:rt,useProgram:Xt,setBlending:Kt,setMaterial:ee,setFlipSided:Vt,setCullFace:_e,setLineWidth:N,setPolygonOffset:xe,setScissorTest:Qt,activeTexture:le,bindTexture:Mt,unbindTexture:I,compressedTexImage2D:M,compressedTexImage3D:z,texImage2D:Lt,texImage3D:it,updateUBOMapping:bt,uniformBlockBinding:lt,texStorage2D:ot,texStorage3D:yt,texSubImage2D:$,texSubImage3D:tt,compressedTexSubImage2D:Y,compressedTexSubImage3D:wt,scissor:ct,viewport:vt,reset:Ht}}function Pm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new se,u=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(I,M){return m?new OffscreenCanvas(I,M):os("canvas")}function g(I,M,z){let $=1,tt=Mt(I);if((tt.width>z||tt.height>z)&&($=z/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Y=Math.floor($*tt.width),wt=Math.floor($*tt.height);d===void 0&&(d=b(Y,wt));let ot=M?b(Y,wt):d;return ot.width=Y,ot.height=wt,ot.getContext("2d").drawImage(I,0,0,Y,wt),Dt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+wt+")."),ot}else return"data"in I&&Dt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function f(I){return I.generateMipmaps}function h(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,M,z,$,tt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Y=M;if(M===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),M===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),M===i.RGBA){let wt=tt?rs:Zt.getTransfer($);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=wt===te?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(I,M){let z;return I?M===null||M===dn||M===Yi?z=i.DEPTH24_STENCIL8:M===Ke?z=i.DEPTH32F_STENCIL8:M===qi&&(z=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===dn||M===Yi?z=i.DEPTH_COMPONENT24:M===Ke?z=i.DEPTH_COMPONENT32F:M===qi&&(z=i.DEPTH_COMPONENT16),z}function v(I,M){return f(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ee&&I.minFilter!==Me?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function T(I){let M=I.target;M.removeEventListener("dispose",T),R(M),M.isVideoTexture&&u.delete(M)}function A(I){let M=I.target;M.removeEventListener("dispose",A),S(M)}function R(I){let M=n.get(I);if(M.__webglInit===void 0)return;let z=I.source,$=p.get(z);if($){let tt=$[M.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&_(I),Object.keys($).length===0&&p.delete(z)}n.remove(I)}function _(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let z=I.source,$=p.get(z);delete $[M.__cacheKey],a.memory.textures--}function S(I){let M=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let tt=0;tt<M.__webglFramebuffer[$].length;tt++)i.deleteFramebuffer(M.__webglFramebuffer[$][tt]);else i.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)i.deleteFramebuffer(M.__webglFramebuffer[$]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let z=I.textures;for(let $=0,tt=z.length;$<tt;$++){let Y=n.get(z[$]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(z[$])}n.remove(I)}let P=0;function F(){P=0}function C(){let I=P;return I>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function L(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function U(I,M){let z=n.get(I);if(I.isVideoTexture&&Qt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let $=I.image;if($===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{J(z,I,M);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function D(I,M){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){J(z,I,M);return}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function B(I,M){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){J(z,I,M);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function V(I,M){let z=n.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&z.__version!==I.version){Q(z,I,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}let q={[ar]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[or]:i.MIRRORED_REPEAT},Z={[Ee]:i.NEAREST,[oc]:i.NEAREST_MIPMAP_NEAREST,[As]:i.NEAREST_MIPMAP_LINEAR,[Me]:i.LINEAR,[Br]:i.LINEAR_MIPMAP_NEAREST,[Sn]:i.LINEAR_MIPMAP_LINEAR},K={[uc]:i.NEVER,[gc]:i.ALWAYS,[fc]:i.LESS,[Sa]:i.LEQUAL,[dc]:i.EQUAL,[wa]:i.GEQUAL,[pc]:i.GREATER,[mc]:i.NOTEQUAL};function et(I,M){if(M.type===Ke&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Me||M.magFilter===Br||M.magFilter===As||M.magFilter===Sn||M.minFilter===Me||M.minFilter===Br||M.minFilter===As||M.minFilter===Sn)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,q[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,q[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,q[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Z[M.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Z[M.minFilter]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,K[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ee||M.minFilter!==As&&M.minFilter!==Sn||M.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function _t(I,M){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",T));let $=M.source,tt=p.get($);tt===void 0&&(tt={},p.set($,tt));let Y=L(M);if(Y!==I.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),tt[Y].usedTimes++;let wt=tt[I.__cacheKey];wt!==void 0&&(tt[I.__cacheKey].usedTimes--,wt.usedTimes===0&&_(M)),I.__cacheKey=Y,I.__webglTexture=tt[Y].texture}return z}function Tt(I,M,z){return Math.floor(Math.floor(I/z)/M)}function Ft(I,M,z,$){let Y=I.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,z,$,M.data);else{Y.sort((it,ct)=>it.start-ct.start);let wt=0;for(let it=1;it<Y.length;it++){let ct=Y[wt],vt=Y[it],bt=ct.start+ct.count,lt=Tt(vt.start,M.width,4),Ht=Tt(ct.start,M.width,4);vt.start<=bt+1&&lt===Ht&&Tt(vt.start+vt.count-1,M.width,4)===lt?ct.count=Math.max(ct.count,vt.start+vt.count-ct.start):(++wt,Y[wt]=vt)}Y.length=wt+1;let ot=i.getParameter(i.UNPACK_ROW_LENGTH),yt=i.getParameter(i.UNPACK_SKIP_PIXELS),Lt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let it=0,ct=Y.length;it<ct;it++){let vt=Y[it],bt=Math.floor(vt.start/4),lt=Math.ceil(vt.count/4),Ht=bt%M.width,O=Math.floor(bt/M.width),dt=lt,st=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Ht,O,dt,st,z,$,M.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function J(I,M,z){let $=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=i.TEXTURE_3D);let tt=_t(I,M),Y=M.source;e.bindTexture($,I.__webglTexture,i.TEXTURE0+z);let wt=n.get(Y);if(Y.version!==wt.__version||tt===!0){e.activeTexture(i.TEXTURE0+z);let ot=Zt.getPrimaries(Zt.workingColorSpace),yt=M.colorSpace===an?null:Zt.getPrimaries(M.colorSpace),Lt=M.colorSpace===an||ot===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let it=g(M.image,!1,s.maxTextureSize);it=le(M,it);let ct=r.convert(M.format,M.colorSpace),vt=r.convert(M.type),bt=y(M.internalFormat,ct,vt,M.colorSpace,M.isVideoTexture);et($,M);let lt,Ht=M.mipmaps,O=M.isVideoTexture!==!0,dt=wt.__version===void 0||tt===!0,st=Y.dataReady,mt=v(M,it);if(M.isDepthTexture)bt=x(M.format===Kn,M.type),dt&&(O?e.texStorage2D(i.TEXTURE_2D,1,bt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,bt,it.width,it.height,0,ct,vt,null));else if(M.isDataTexture)if(Ht.length>0){O&&dt&&e.texStorage2D(i.TEXTURE_2D,mt,bt,Ht[0].width,Ht[0].height);for(let nt=0,j=Ht.length;nt<j;nt++)lt=Ht[nt],O?st&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,lt.width,lt.height,ct,vt,lt.data):e.texImage2D(i.TEXTURE_2D,nt,bt,lt.width,lt.height,0,ct,vt,lt.data);M.generateMipmaps=!1}else O?(dt&&e.texStorage2D(i.TEXTURE_2D,mt,bt,it.width,it.height),st&&Ft(M,it,ct,vt)):e.texImage2D(i.TEXTURE_2D,0,bt,it.width,it.height,0,ct,vt,it.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,bt,Ht[0].width,Ht[0].height,it.depth);for(let nt=0,j=Ht.length;nt<j;nt++)if(lt=Ht[nt],M.format!==He)if(ct!==null)if(O){if(st)if(M.layerUpdates.size>0){let at=Vo(lt.width,lt.height,M.format,M.type);for(let Ot of M.layerUpdates){let ce=lt.data.subarray(Ot*at/lt.data.BYTES_PER_ELEMENT,(Ot+1)*at/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Ot,lt.width,lt.height,1,ct,ce)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,lt.width,lt.height,it.depth,ct,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,bt,lt.width,lt.height,it.depth,0,lt.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?st&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,lt.width,lt.height,it.depth,ct,vt,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,bt,lt.width,lt.height,it.depth,0,ct,vt,lt.data)}else{O&&dt&&e.texStorage2D(i.TEXTURE_2D,mt,bt,Ht[0].width,Ht[0].height);for(let nt=0,j=Ht.length;nt<j;nt++)lt=Ht[nt],M.format!==He?ct!==null?O?st&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,lt.width,lt.height,ct,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,bt,lt.width,lt.height,0,lt.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?st&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,lt.width,lt.height,ct,vt,lt.data):e.texImage2D(i.TEXTURE_2D,nt,bt,lt.width,lt.height,0,ct,vt,lt.data)}else if(M.isDataArrayTexture)if(O){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,bt,it.width,it.height,it.depth),st)if(M.layerUpdates.size>0){let nt=Vo(it.width,it.height,M.format,M.type);for(let j of M.layerUpdates){let at=it.data.subarray(j*nt/it.data.BYTES_PER_ELEMENT,(j+1)*nt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,it.width,it.height,1,ct,vt,at)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ct,vt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,it.width,it.height,it.depth,0,ct,vt,it.data);else if(M.isData3DTexture)O?(dt&&e.texStorage3D(i.TEXTURE_3D,mt,bt,it.width,it.height,it.depth),st&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ct,vt,it.data)):e.texImage3D(i.TEXTURE_3D,0,bt,it.width,it.height,it.depth,0,ct,vt,it.data);else if(M.isFramebufferTexture){if(dt)if(O)e.texStorage2D(i.TEXTURE_2D,mt,bt,it.width,it.height);else{let nt=it.width,j=it.height;for(let at=0;at<mt;at++)e.texImage2D(i.TEXTURE_2D,at,bt,nt,j,0,ct,vt,null),nt>>=1,j>>=1}}else if(Ht.length>0){if(O&&dt){let nt=Mt(Ht[0]);e.texStorage2D(i.TEXTURE_2D,mt,bt,nt.width,nt.height)}for(let nt=0,j=Ht.length;nt<j;nt++)lt=Ht[nt],O?st&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ct,vt,lt):e.texImage2D(i.TEXTURE_2D,nt,bt,ct,vt,lt);M.generateMipmaps=!1}else if(O){if(dt){let nt=Mt(it);e.texStorage2D(i.TEXTURE_2D,mt,bt,nt.width,nt.height)}st&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,vt,it)}else e.texImage2D(i.TEXTURE_2D,0,bt,ct,vt,it);f(M)&&h($),wt.__version=Y.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Q(I,M,z){if(M.image.length!==6)return;let $=_t(I,M),tt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+z);let Y=n.get(tt);if(tt.version!==Y.__version||$===!0){e.activeTexture(i.TEXTURE0+z);let wt=Zt.getPrimaries(Zt.workingColorSpace),ot=M.colorSpace===an?null:Zt.getPrimaries(M.colorSpace),yt=M.colorSpace===an||wt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Lt=M.isCompressedTexture||M.image[0].isCompressedTexture,it=M.image[0]&&M.image[0].isDataTexture,ct=[];for(let j=0;j<6;j++)!Lt&&!it?ct[j]=g(M.image[j],!0,s.maxCubemapSize):ct[j]=it?M.image[j].image:M.image[j],ct[j]=le(M,ct[j]);let vt=ct[0],bt=r.convert(M.format,M.colorSpace),lt=r.convert(M.type),Ht=y(M.internalFormat,bt,lt,M.colorSpace),O=M.isVideoTexture!==!0,dt=Y.__version===void 0||$===!0,st=tt.dataReady,mt=v(M,vt);et(i.TEXTURE_CUBE_MAP,M);let nt;if(Lt){O&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ht,vt.width,vt.height);for(let j=0;j<6;j++){nt=ct[j].mipmaps;for(let at=0;at<nt.length;at++){let Ot=nt[at];M.format!==He?bt!==null?O?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,at,0,0,Ot.width,Ot.height,bt,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,at,Ht,Ot.width,Ot.height,0,Ot.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,at,0,0,Ot.width,Ot.height,bt,lt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,at,Ht,Ot.width,Ot.height,0,bt,lt,Ot.data)}}}else{if(nt=M.mipmaps,O&&dt){nt.length>0&&mt++;let j=Mt(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ht,j.width,j.height)}for(let j=0;j<6;j++)if(it){O?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ct[j].width,ct[j].height,bt,lt,ct[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ht,ct[j].width,ct[j].height,0,bt,lt,ct[j].data);for(let at=0;at<nt.length;at++){let ce=nt[at].image[j].image;O?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,at+1,0,0,ce.width,ce.height,bt,lt,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,at+1,Ht,ce.width,ce.height,0,bt,lt,ce.data)}}else{O?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,bt,lt,ct[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ht,bt,lt,ct[j]);for(let at=0;at<nt.length;at++){let Ot=nt[at];O?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,at+1,0,0,bt,lt,Ot.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,at+1,Ht,bt,lt,Ot.image[j])}}}f(M)&&h(i.TEXTURE_CUBE_MAP),Y.__version=tt.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function pt(I,M,z,$,tt,Y){let wt=r.convert(z.format,z.colorSpace),ot=r.convert(z.type),yt=y(z.internalFormat,wt,ot,z.colorSpace),Lt=n.get(M),it=n.get(z);if(it.__renderTarget=M,!Lt.__hasExternalTextures){let ct=Math.max(1,M.width>>Y),vt=Math.max(1,M.height>>Y);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,yt,ct,vt,M.depth,0,wt,ot,null):e.texImage2D(tt,Y,yt,ct,vt,0,wt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),xe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,tt,it.__webglTexture,0,N(M)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,tt,it.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(I,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let $=M.depthTexture,tt=$&&$.isDepthTexture?$.type:null,Y=x(M.stencilBuffer,tt),wt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N(M),Y,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,N(M),Y,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Y,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,I)}else{let $=M.textures;for(let tt=0;tt<$.length;tt++){let Y=$[tt],wt=r.convert(Y.format,Y.colorSpace),ot=r.convert(Y.type),yt=y(Y.internalFormat,wt,ot,Y.colorSpace);xe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N(M),yt,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,N(M),yt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,yt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(I,M,z){let $=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(M.depthTexture);if(tt.__renderTarget=M,(!tt.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$){if(tt.__webglInit===void 0&&(tt.__webglInit=!0,M.depthTexture.addEventListener("dispose",T)),tt.__webglTexture===void 0){tt.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),et(i.TEXTURE_CUBE_MAP,M.depthTexture);let Lt=r.convert(M.depthTexture.format),it=r.convert(M.depthTexture.type),ct;M.depthTexture.format===Mn?ct=i.DEPTH_COMPONENT24:M.depthTexture.format===Kn&&(ct=i.DEPTH24_STENCIL8);for(let vt=0;vt<6;vt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ct,M.width,M.height,0,Lt,it,null)}}else U(M.depthTexture,0);let Y=tt.__webglTexture,wt=N(M),ot=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,yt=M.depthTexture.format===Kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Mn)xe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,ot,Y,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,yt,ot,Y,0);else if(M.depthTexture.format===Kn)xe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,ot,Y,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,yt,ot,Y,0);else throw new Error("Unknown depthTexture format")}function Xt(I){let M=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let $=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){let tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),M.__depthDisposeCallback=tt}M.__boundDepthTexture=$}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let $=0;$<6;$++)rt(M.__webglFramebuffer[$],I,$);else{let $=I.texture.mipmaps;$&&$.length>0?rt(M.__webglFramebuffer[0],I,0):rt(M.__webglFramebuffer,I,0)}else if(z){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=i.createRenderbuffer(),St(M.__webglDepthbuffer[$],I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}}else{let $=I.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),St(M.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(I,M,z){let $=n.get(I);M!==void 0&&pt($.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Xt(I)}function Wt(I){let M=I.texture,z=n.get(I),$=n.get(M);I.addEventListener("dispose",A);let tt=I.textures,Y=I.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=M.version,a.memory.textures++),Y){z.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[ot]=[];for(let yt=0;yt<M.mipmaps.length;yt++)z.__webglFramebuffer[ot][yt]=i.createFramebuffer()}else z.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let ot=0;ot<M.mipmaps.length;ot++)z.__webglFramebuffer[ot]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ot=0,yt=tt.length;ot<yt;ot++){let Lt=n.get(tt[ot]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&xe(I)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ot=0;ot<tt.length;ot++){let yt=tt[ot];z.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ot]);let Lt=r.convert(yt.format,yt.colorSpace),it=r.convert(yt.type),ct=y(yt.internalFormat,Lt,it,yt.colorSpace,I.isXRRenderTarget===!0),vt=N(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,ct,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,z.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),St(z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),et(i.TEXTURE_CUBE_MAP,M);for(let ot=0;ot<6;ot++)if(M.mipmaps&&M.mipmaps.length>0)for(let yt=0;yt<M.mipmaps.length;yt++)pt(z.__webglFramebuffer[ot][yt],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt);else pt(z.__webglFramebuffer[ot],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);f(M)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ot=0,yt=tt.length;ot<yt;ot++){let Lt=tt[ot],it=n.get(Lt),ct=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ct=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,it.__webglTexture),et(ct,Lt),pt(z.__webglFramebuffer,I,Lt,i.COLOR_ATTACHMENT0+ot,ct,0),f(Lt)&&h(ct)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ot=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,$.__webglTexture),et(ot,M),M.mipmaps&&M.mipmaps.length>0)for(let yt=0;yt<M.mipmaps.length;yt++)pt(z.__webglFramebuffer[yt],I,M,i.COLOR_ATTACHMENT0,ot,yt);else pt(z.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,ot,0);f(M)&&h(ot),e.unbindTexture()}I.depthBuffer&&Xt(I)}function Kt(I){let M=I.textures;for(let z=0,$=M.length;z<$;z++){let tt=M[z];if(f(tt)){let Y=w(I),wt=n.get(tt).__webglTexture;e.bindTexture(Y,wt),h(Y),e.unbindTexture()}}}let ee=[],Vt=[];function _e(I){if(I.samples>0){if(xe(I)===!1){let M=I.textures,z=I.width,$=I.height,tt=i.COLOR_BUFFER_BIT,Y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(I),ot=M.length>1;if(ot)for(let Lt=0;Lt<M.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let yt=I.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Lt=0;Lt<M.length;Lt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Lt]);let it=n.get(M[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,z,$,0,0,z,$,tt,i.NEAREST),c===!0&&(ee.length=0,Vt.length=0,ee.push(i.COLOR_ATTACHMENT0+Lt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ee.push(Y),Vt.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Vt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Lt=0;Lt<M.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Lt]);let it=n.get(M[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function N(I){return Math.min(s.maxSamples,I.samples)}function xe(I){let M=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Qt(I){let M=a.render.frame;u.get(I)!==M&&(u.set(I,M),I.update())}function le(I,M){let z=I.colorSpace,$=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==fi&&z!==an&&(Zt.getTransfer(z)===te?($!==He||tt!==$e)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",z)),M}function Mt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=F,this.setTexture2D=U,this.setTexture2DArray=D,this.setTexture3D=B,this.setTextureCube=V,this.rebindTextures=ge,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=xe,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Lm(i,t){function e(n,s=an){let r,a=Zt.getTransfer(s);if(n===$e)return i.UNSIGNED_BYTE;if(n===kr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Io)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Po)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Co)return i.BYTE;if(n===Ro)return i.SHORT;if(n===qi)return i.UNSIGNED_SHORT;if(n===zr)return i.INT;if(n===dn)return i.UNSIGNED_INT;if(n===Ke)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===Lo)return i.ALPHA;if(n===Do)return i.RGB;if(n===He)return i.RGBA;if(n===Mn)return i.DEPTH_COMPONENT;if(n===Kn)return i.DEPTH_STENCIL;if(n===Uo)return i.RED;if(n===Hr)return i.RED_INTEGER;if(n===gi)return i.RG;if(n===Gr)return i.RG_INTEGER;if(n===Wr)return i.RGBA_INTEGER;if(n===Ts||n===Es||n===Cs||n===Rs)if(a===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ts)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Es)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ts)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Es)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xr||n===qr||n===Yr||n===Zr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jr||n===$r||n===Kr||n===jr||n===Qr||n===ta||n===ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jr||n===$r)return a===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kr)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jr)return r.COMPRESSED_R11_EAC;if(n===Qr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===ea)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===fa||n===da||n===pa||n===ma)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===na)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ia)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ra)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===aa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===la)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ca)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ha)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ua)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===da)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ma)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ga||n===_a||n===xa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ga)return a===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===va||n===ya||n===Ma||n===ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Um=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,el=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new vs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:Dm,fragmentShader:Um,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new ys(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nl=class extends Nn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,p=null,m=null,b=null,g=typeof XRWebGLBinding<"u",f=new el,h={},w=e.getContextAttributes(),y=null,x=null,v=[],T=[],A=new se,R=null,_=new Ue;_.viewport=new zt;let S=new Ue;S.viewport=new zt;let P=[_,S],F=new Cr,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Q=v[J];return Q===void 0&&(Q=new Gi,v[J]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(J){let Q=v[J];return Q===void 0&&(Q=new Gi,v[J]=Q),Q.getGripSpace()},this.getHand=function(J){let Q=v[J];return Q===void 0&&(Q=new Gi,v[J]=Q),Q.getHandSpace()};function U(J){let Q=T.indexOf(J.inputSource);if(Q===-1)return;let pt=v[Q];pt!==void 0&&(pt.update(J.inputSource,J.frame,l||a),pt.dispatchEvent({type:J.type,data:J.inputSource}))}function D(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",B);for(let J=0;J<v.length;J++){let Q=T[J];Q!==null&&(T[J]=null,v[J].disconnect(Q))}C=null,L=null,f.reset();for(let J in h)delete h[J];t.setRenderTarget(y),m=null,p=null,d=null,s=null,x=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",D),s.addEventListener("inputsourceschange",B),w.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,St=null,rt=null;w.depth&&(rt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=w.stencil?Kn:Mn,St=w.stencil?Yi:dn);let Xt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Xt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new Ze(p.textureWidth,p.textureHeight,{format:He,type:$e,depthTexture:new Yn(p.textureWidth,p.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let pt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Ze(m.framebufferWidth,m.framebufferHeight,{format:He,type:$e,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function B(J){for(let Q=0;Q<J.removed.length;Q++){let pt=J.removed[Q],St=T.indexOf(pt);St>=0&&(T[St]=null,v[St].disconnect(pt))}for(let Q=0;Q<J.added.length;Q++){let pt=J.added[Q],St=T.indexOf(pt);if(St===-1){for(let Xt=0;Xt<v.length;Xt++)if(Xt>=T.length){T.push(pt),St=Xt;break}else if(T[Xt]===null){T[Xt]=pt,St=Xt;break}if(St===-1)break}let rt=v[St];rt&&rt.connect(pt)}}let V=new G,q=new G;function Z(J,Q,pt){V.setFromMatrixPosition(Q.matrixWorld),q.setFromMatrixPosition(pt.matrixWorld);let St=V.distanceTo(q),rt=Q.projectionMatrix.elements,Xt=pt.projectionMatrix.elements,ge=rt[14]/(rt[10]-1),Wt=rt[14]/(rt[10]+1),Kt=(rt[9]+1)/rt[5],ee=(rt[9]-1)/rt[5],Vt=(rt[8]-1)/rt[0],_e=(Xt[8]+1)/Xt[0],N=ge*Vt,xe=ge*_e,Qt=St/(-Vt+_e),le=Qt*-Vt;if(Q.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(le),J.translateZ(Qt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),rt[10]===-1)J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Mt=ge+Qt,I=Wt+Qt,M=N-le,z=xe+(St-le),$=Kt*Wt/I*Mt,tt=ee*Wt/I*Mt;J.projectionMatrix.makePerspective(M,z,$,tt,Mt,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function K(J,Q){Q===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Q.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Q=J.near,pt=J.far;f.texture!==null&&(f.depthNear>0&&(Q=f.depthNear),f.depthFar>0&&(pt=f.depthFar)),F.near=S.near=_.near=Q,F.far=S.far=_.far=pt,(C!==F.near||L!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,L=F.far),F.layers.mask=J.layers.mask|6,_.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;let St=J.parent,rt=F.cameras;K(F,St);for(let Xt=0;Xt<rt.length;Xt++)K(rt[Xt],St);rt.length===2?Z(F,_,S):F.projectionMatrix.copy(_.projectionMatrix),et(J,F,St)};function et(J,Q,pt){pt===null?J.matrix.copy(Q.matrixWorld):(J.matrix.copy(pt.matrixWorld),J.matrix.invert(),J.matrix.multiply(Q.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=cr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(J){c=J,p!==null&&(p.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(F)},this.getCameraTexture=function(J){return h[J]};let _t=null;function Tt(J,Q){if(u=Q.getViewerPose(l||a),b=Q,u!==null){let pt=u.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let St=!1;pt.length!==F.cameras.length&&(F.cameras.length=0,St=!0);for(let Wt=0;Wt<pt.length;Wt++){let Kt=pt[Wt],ee=null;if(m!==null)ee=m.getViewport(Kt);else{let _e=d.getViewSubImage(p,Kt);ee=_e.viewport,Wt===0&&(t.setRenderTargetTextures(x,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(x))}let Vt=P[Wt];Vt===void 0&&(Vt=new Ue,Vt.layers.enable(Wt),Vt.viewport=new zt,P[Wt]=Vt),Vt.matrix.fromArray(Kt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Kt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(ee.x,ee.y,ee.width,ee.height),Wt===0&&(F.matrix.copy(Vt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),St===!0&&F.cameras.push(Vt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let Wt=d.getDepthInformation(pt[0]);Wt&&Wt.isValid&&Wt.texture&&f.init(Wt,s.renderState)}if(rt&&rt.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let Wt=0;Wt<pt.length;Wt++){let Kt=pt[Wt].camera;if(Kt){let ee=h[Kt];ee||(ee=new vs,h[Kt]=ee);let Vt=d.getCameraImage(Kt);ee.sourceTexture=Vt}}}}for(let pt=0;pt<v.length;pt++){let St=T[pt],rt=v[pt];St!==null&&rt!==void 0&&rt.update(St,Q,l||a)}_t&&_t(J,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),b=null}let Ft=new Wc;Ft.setAnimationLoop(Tt),this.setAnimationLoop=function(J){_t=J},this.dispose=function(){}}},vi=new nn,Nm=new fe;function Fm(i,t){function e(f,h){f.matrixAutoUpdate===!0&&f.updateMatrix(),h.value.copy(f.matrix)}function n(f,h){h.color.getRGB(f.fogColor.value,Bo(i)),h.isFog?(f.fogNear.value=h.near,f.fogFar.value=h.far):h.isFogExp2&&(f.fogDensity.value=h.density)}function s(f,h,w,y,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(f,h):h.isMeshToonMaterial?(r(f,h),d(f,h)):h.isMeshPhongMaterial?(r(f,h),u(f,h)):h.isMeshStandardMaterial?(r(f,h),p(f,h),h.isMeshPhysicalMaterial&&m(f,h,x)):h.isMeshMatcapMaterial?(r(f,h),b(f,h)):h.isMeshDepthMaterial?r(f,h):h.isMeshDistanceMaterial?(r(f,h),g(f,h)):h.isMeshNormalMaterial?r(f,h):h.isLineBasicMaterial?(a(f,h),h.isLineDashedMaterial&&o(f,h)):h.isPointsMaterial?c(f,h,w,y):h.isSpriteMaterial?l(f,h):h.isShadowMaterial?(f.color.value.copy(h.color),f.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(f,h){f.opacity.value=h.opacity,h.color&&f.diffuse.value.copy(h.color),h.emissive&&f.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.bumpMap&&(f.bumpMap.value=h.bumpMap,e(h.bumpMap,f.bumpMapTransform),f.bumpScale.value=h.bumpScale,h.side===Re&&(f.bumpScale.value*=-1)),h.normalMap&&(f.normalMap.value=h.normalMap,e(h.normalMap,f.normalMapTransform),f.normalScale.value.copy(h.normalScale),h.side===Re&&f.normalScale.value.negate()),h.displacementMap&&(f.displacementMap.value=h.displacementMap,e(h.displacementMap,f.displacementMapTransform),f.displacementScale.value=h.displacementScale,f.displacementBias.value=h.displacementBias),h.emissiveMap&&(f.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,f.emissiveMapTransform)),h.specularMap&&(f.specularMap.value=h.specularMap,e(h.specularMap,f.specularMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest);let w=t.get(h),y=w.envMap,x=w.envMapRotation;y&&(f.envMap.value=y,vi.copy(x),vi.x*=-1,vi.y*=-1,vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),f.envMapRotation.value.setFromMatrix4(Nm.makeRotationFromEuler(vi)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=h.reflectivity,f.ior.value=h.ior,f.refractionRatio.value=h.refractionRatio),h.lightMap&&(f.lightMap.value=h.lightMap,f.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,f.lightMapTransform)),h.aoMap&&(f.aoMap.value=h.aoMap,f.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,f.aoMapTransform))}function a(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform))}function o(f,h){f.dashSize.value=h.dashSize,f.totalSize.value=h.dashSize+h.gapSize,f.scale.value=h.scale}function c(f,h,w,y){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.size.value=h.size*w,f.scale.value=y*.5,h.map&&(f.map.value=h.map,e(h.map,f.uvTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function l(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.rotation.value=h.rotation,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function u(f,h){f.specular.value.copy(h.specular),f.shininess.value=Math.max(h.shininess,1e-4)}function d(f,h){h.gradientMap&&(f.gradientMap.value=h.gradientMap)}function p(f,h){f.metalness.value=h.metalness,h.metalnessMap&&(f.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,f.metalnessMapTransform)),f.roughness.value=h.roughness,h.roughnessMap&&(f.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,f.roughnessMapTransform)),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)}function m(f,h,w){f.ior.value=h.ior,h.sheen>0&&(f.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),f.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(f.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,f.sheenColorMapTransform)),h.sheenRoughnessMap&&(f.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,f.sheenRoughnessMapTransform))),h.clearcoat>0&&(f.clearcoat.value=h.clearcoat,f.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(f.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,f.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(f.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Re&&f.clearcoatNormalScale.value.negate())),h.dispersion>0&&(f.dispersion.value=h.dispersion),h.iridescence>0&&(f.iridescence.value=h.iridescence,f.iridescenceIOR.value=h.iridescenceIOR,f.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(f.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,f.iridescenceMapTransform)),h.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),h.transmission>0&&(f.transmission.value=h.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(f.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,f.transmissionMapTransform)),f.thickness.value=h.thickness,h.thicknessMap&&(f.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=h.attenuationDistance,f.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(f.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(f.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=h.specularIntensity,f.specularColor.value.copy(h.specularColor),h.specularColorMap&&(f.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,f.specularColorMapTransform)),h.specularIntensityMap&&(f.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,f.specularIntensityMapTransform))}function b(f,h){h.matcap&&(f.matcap.value=h.matcap)}function g(f,h){let w=t.get(h).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Om(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,y){let x=y.program;n.uniformBlockBinding(w,x)}function l(w,y){let x=s[w.id];x===void 0&&(b(w),x=u(w),s[w.id]=x,w.addEventListener("dispose",f));let v=y.program;n.updateUBOMapping(w,v);let T=t.render.frame;r[w.id]!==T&&(p(w),r[w.id]=T)}function u(w){let y=d();w.__bindingPointIndex=y;let x=i.createBuffer(),v=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return Pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let y=s[w.id],x=w.uniforms,v=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,A=x.length;T<A;T++){let R=Array.isArray(x[T])?x[T]:[x[T]];for(let _=0,S=R.length;_<S;_++){let P=R[_];if(m(P,T,_,v)===!0){let F=P.__offset,C=Array.isArray(P.value)?P.value:[P.value],L=0;for(let U=0;U<C.length;U++){let D=C[U],B=g(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,F+L,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,L),L+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,y,x,v){let T=w.value,A=y+"_"+x;if(v[A]===void 0)return typeof T=="number"||typeof T=="boolean"?v[A]=T:v[A]=T.clone(),!0;{let R=v[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return v[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function b(w){let y=w.uniforms,x=0,v=16;for(let A=0,R=y.length;A<R;A++){let _=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,P=_.length;S<P;S++){let F=_[S],C=Array.isArray(F.value)?F.value:[F.value];for(let L=0,U=C.length;L<U;L++){let D=C[L],B=g(D),V=x%v,q=V%B.boundary,Z=V+q;x+=q,Z!==0&&v-Z<B.storage&&(x+=v-Z),F.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=B.storage}}}let T=x%v;return T>0&&(x+=v-T),w.__size=x,w.__cache={},this}function g(w){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Dt("WebGLRenderer: Unsupported uniform value type.",w),y}function f(w){let y=w.target;y.removeEventListener("dispose",f);let x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:h}}var Bm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),An=null;function zm(){return An===null&&(An=new Wi(Bm,16,16,gi,wn),An.name="DFG_LUT",An.minFilter=Me,An.magFilter=Me,An.wrapS=vn,An.wrapT=vn,An.generateMipmaps=!1,An.needsUpdate=!0),An}var Ca=class{constructor(t={}){let{canvas:e=_c(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:m=$e}=t;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=a;let g=m,f=new Set([Wr,Gr,Hr]),h=new Set([$e,dn,qi,Yi,kr,Vr]),w=new Uint32Array(4),y=new Int32Array(4),x=null,v=null,T=[],A=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=Ye;let P=0,F=0,C=null,L=-1,U=null,D=new zt,B=new zt,V=null,q=new jt(0),Z=0,K=e.width,et=e.height,_t=1,Tt=null,Ft=null,J=new zt(0,0,K,et),Q=new zt(0,0,K,et),pt=!1,St=new _s,rt=!1,Xt=!1,ge=new fe,Wt=new G,Kt=new zt,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function _e(){return C===null?_t:1}let N=n;function xe(E,k){return e.getContext(E,k)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"182"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",ne,!1),N===null){let k="webgl2";if(N=xe(k,E),N===null)throw xe(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw Pt("WebGLRenderer: "+E.message),E}let Qt,le,Mt,I,M,z,$,tt,Y,wt,ot,yt,Lt,it,ct,vt,bt,lt,Ht,O,dt,st,mt,nt;function j(){Qt=new qd(N),Qt.init(),st=new Lm(N,Qt),le=new Od(N,Qt,t,st),Mt=new Im(N,Qt),le.reversedDepthBuffer&&p&&Mt.buffers.depth.setReversed(!0),I=new Jd(N),M=new mm,z=new Pm(N,Qt,Mt,M,le,st,I),$=new zd(_),tt=new Xd(_),Y=new jh(N),mt=new Nd(N,Y),wt=new Yd(N,Y,I,mt),ot=new Kd(N,wt,Y,I),Ht=new $d(N,le,z),vt=new Bd(M),yt=new pm(_,$,tt,Qt,le,mt,vt),Lt=new Fm(_,M),it=new _m,ct=new Sm(Qt),lt=new Ud(_,$,tt,Mt,ot,b,c),bt=new Cm(_,ot,le),nt=new Om(N,I,le,Mt),O=new Fd(N,Qt,I),dt=new Zd(N,Qt,I),I.programs=yt.programs,_.capabilities=le,_.extensions=Qt,_.properties=M,_.renderLists=it,_.shadowMap=bt,_.state=Mt,_.info=I}j(),g!==$e&&(R=new Qd(g,e.width,e.height,s,r));let at=new nl(_,N);this.xr=at,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=Qt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Qt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(E){E!==void 0&&(_t=E,this.setSize(K,et,!1))},this.getSize=function(E){return E.set(K,et)},this.setSize=function(E,k,X=!0){if(at.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}K=E,et=k,e.width=Math.floor(E*_t),e.height=Math.floor(k*_t),X===!0&&(e.style.width=E+"px",e.style.height=k+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(K*_t,et*_t).floor()},this.setDrawingBufferSize=function(E,k,X){K=E,et=k,_t=X,e.width=Math.floor(E*X),e.height=Math.floor(k*X),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(g===$e){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(J)},this.setViewport=function(E,k,X,W){E.isVector4?J.set(E.x,E.y,E.z,E.w):J.set(E,k,X,W),Mt.viewport(D.copy(J).multiplyScalar(_t).round())},this.getScissor=function(E){return E.copy(Q)},this.setScissor=function(E,k,X,W){E.isVector4?Q.set(E.x,E.y,E.z,E.w):Q.set(E,k,X,W),Mt.scissor(B.copy(Q).multiplyScalar(_t).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(E){Mt.setScissorTest(pt=E)},this.setOpaqueSort=function(E){Tt=E},this.setTransparentSort=function(E){Ft=E},this.getClearColor=function(E){return E.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,X=!0){let W=0;if(E){let H=!1;if(C!==null){let ht=C.texture.format;H=f.has(ht)}if(H){let ht=C.texture.type,gt=h.has(ht),ft=lt.getClearColor(),xt=lt.getClearAlpha(),Et=ft.r,It=ft.g,Ct=ft.b;gt?(w[0]=Et,w[1]=It,w[2]=Ct,w[3]=xt,N.clearBufferuiv(N.COLOR,0,w)):(y[0]=Et,y[1]=It,y[2]=Ct,y[3]=xt,N.clearBufferiv(N.COLOR,0,y))}else W|=N.COLOR_BUFFER_BIT}k&&(W|=N.DEPTH_BUFFER_BIT),X&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",ne,!1),lt.dispose(),it.dispose(),ct.dispose(),M.dispose(),$.dispose(),tt.dispose(),ot.dispose(),mt.dispose(),nt.dispose(),yt.dispose(),at.dispose(),at.removeEventListener("sessionstart",pl),at.removeEventListener("sessionend",ml),ii.stop()};function Ot(E){E.preventDefault(),Oo("WebGLRenderer: Context Lost."),S=!0}function ce(){Oo("WebGLRenderer: Context Restored."),S=!1;let E=I.autoReset,k=bt.enabled,X=bt.autoUpdate,W=bt.needsUpdate,H=bt.type;j(),I.autoReset=E,bt.enabled=k,bt.autoUpdate=X,bt.needsUpdate=W,bt.type=H}function ne(E){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function _n(E){let k=E.target;k.removeEventListener("dispose",_n),Cn(k)}function Cn(E){uh(E),M.remove(E)}function uh(E){let k=M.get(E).programs;k!==void 0&&(k.forEach(function(X){yt.releaseProgram(X)}),E.isShaderMaterial&&yt.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,X,W,H,ht){k===null&&(k=ee);let gt=H.isMesh&&H.matrixWorld.determinant()<0,ft=dh(E,k,X,W,H);Mt.setMaterial(W,gt);let xt=X.index,Et=1;if(W.wireframe===!0){if(xt=wt.getWireframeAttribute(X),xt===void 0)return;Et=2}let It=X.drawRange,Ct=X.attributes.position,Gt=It.start*Et,re=(It.start+It.count)*Et;ht!==null&&(Gt=Math.max(Gt,ht.start*Et),re=Math.min(re,(ht.start+ht.count)*Et)),xt!==null?(Gt=Math.max(Gt,0),re=Math.min(re,xt.count)):Ct!=null&&(Gt=Math.max(Gt,0),re=Math.min(re,Ct.count));let de=re-Gt;if(de<0||de===1/0)return;mt.setup(H,W,ft,X,xt);let pe,ae=O;if(xt!==null&&(pe=Y.get(xt),ae=dt,ae.setIndex(pe)),H.isMesh)W.wireframe===!0?(Mt.setLineWidth(W.wireframeLinewidth*_e()),ae.setMode(N.LINES)):ae.setMode(N.TRIANGLES);else if(H.isLine){let Rt=W.linewidth;Rt===void 0&&(Rt=1),Mt.setLineWidth(Rt*_e()),H.isLineSegments?ae.setMode(N.LINES):H.isLineLoop?ae.setMode(N.LINE_LOOP):ae.setMode(N.LINE_STRIP)}else H.isPoints?ae.setMode(N.POINTS):H.isSprite&&ae.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)zi("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))ae.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Rt=H._multiDrawStarts,ie=H._multiDrawCounts,Jt=H._multiDrawCount,Ge=xt?Y.get(xt).bytesPerElement:1,wi=M.get(W).currentProgram.getUniforms();for(let We=0;We<Jt;We++)wi.setValue(N,"_gl_DrawID",We),ae.render(Rt[We]/Ge,ie[We])}else if(H.isInstancedMesh)ae.renderInstances(Gt,de,H.count);else if(X.isInstancedBufferGeometry){let Rt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ie=Math.min(X.instanceCount,Rt);ae.renderInstances(Gt,de,ie)}else ae.render(Gt,de)};function dl(E,k,X){E.transparent===!0&&E.side===Ie&&E.forceSinglePass===!1?(E.side=Re,E.needsUpdate=!0,Bs(E,k,X),E.side=en,E.needsUpdate=!0,Bs(E,k,X),E.side=Ie):Bs(E,k,X)}this.compile=function(E,k,X=null){X===null&&(X=E),v=ct.get(X),v.init(k),A.push(v),X.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),E!==X&&E.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),v.setupLights();let W=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ht=H.material;if(ht)if(Array.isArray(ht))for(let gt=0;gt<ht.length;gt++){let ft=ht[gt];dl(ft,X,H),W.add(ft)}else dl(ht,X,H),W.add(ht)}),v=A.pop(),W},this.compileAsync=function(E,k,X=null){let W=this.compile(E,k,X);return new Promise(H=>{function ht(){if(W.forEach(function(gt){M.get(gt).currentProgram.isReady()&&W.delete(gt)}),W.size===0){H(E);return}setTimeout(ht,10)}Qt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Fa=null;function fh(E){Fa&&Fa(E)}function pl(){ii.stop()}function ml(){ii.start()}let ii=new Wc;ii.setAnimationLoop(fh),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(E){Fa=E,at.setAnimationLoop(E),E===null?ii.stop():ii.start()},at.addEventListener("sessionstart",pl),at.addEventListener("sessionend",ml),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;let X=at.enabled===!0&&at.isPresenting===!0,W=R!==null&&(C===null||X)&&R.begin(_,C);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(k),k=at.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,k,C),v=ct.get(E,A.length),v.init(k),A.push(v),ge.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),St.setFromProjectionMatrix(ge,hn,k.reversedDepth),Xt=this.localClippingEnabled,rt=vt.init(this.clippingPlanes,Xt),x=it.get(E,T.length),x.init(),T.push(x),at.enabled===!0&&at.isPresenting===!0){let gt=_.xr.getDepthSensingMesh();gt!==null&&Oa(gt,k,-1/0,_.sortObjects)}Oa(E,k,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(Tt,Ft),Vt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Vt&&lt.addToRenderList(x,E),this.info.render.frame++,rt===!0&&vt.beginShadows();let H=v.state.shadowsArray;if(bt.render(H,E,k),rt===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(W&&R.hasRenderPass())===!1){let gt=x.opaque,ft=x.transmissive;if(v.setupLights(),k.isArrayCamera){let xt=k.cameras;if(ft.length>0)for(let Et=0,It=xt.length;Et<It;Et++){let Ct=xt[Et];_l(gt,ft,E,Ct)}Vt&&lt.render(E);for(let Et=0,It=xt.length;Et<It;Et++){let Ct=xt[Et];gl(x,E,Ct,Ct.viewport)}}else ft.length>0&&_l(gt,ft,E,k),Vt&&lt.render(E),gl(x,E,k)}C!==null&&F===0&&(z.updateMultisampleRenderTarget(C),z.updateRenderTargetMipmap(C)),W&&R.end(_),E.isScene===!0&&E.onAfterRender(_,E,k),mt.resetDefaultState(),L=-1,U=null,A.pop(),A.length>0?(v=A[A.length-1],rt===!0&&vt.setGlobalState(_.clippingPlanes,v.state.camera)):v=null,T.pop(),T.length>0?x=T[T.length-1]:x=null};function Oa(E,k,X,W){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||St.intersectsSprite(E)){W&&Kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ge);let gt=ot.update(E),ft=E.material;ft.visible&&x.push(E,gt,ft,X,Kt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||St.intersectsObject(E))){let gt=ot.update(E),ft=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Kt.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Kt.copy(gt.boundingSphere.center)),Kt.applyMatrix4(E.matrixWorld).applyMatrix4(ge)),Array.isArray(ft)){let xt=gt.groups;for(let Et=0,It=xt.length;Et<It;Et++){let Ct=xt[Et],Gt=ft[Ct.materialIndex];Gt&&Gt.visible&&x.push(E,gt,Gt,X,Kt.z,Ct)}}else ft.visible&&x.push(E,gt,ft,X,Kt.z,null)}}let ht=E.children;for(let gt=0,ft=ht.length;gt<ft;gt++)Oa(ht[gt],k,X,W)}function gl(E,k,X,W){let{opaque:H,transmissive:ht,transparent:gt}=E;v.setupLightsView(X),rt===!0&&vt.setGlobalState(_.clippingPlanes,X),W&&Mt.viewport(D.copy(W)),H.length>0&&Os(H,k,X),ht.length>0&&Os(ht,k,X),gt.length>0&&Os(gt,k,X),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function _l(E,k,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[W.id]===void 0){let Gt=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[W.id]=new Ze(1,1,{generateMipmaps:!0,type:Gt?wn:$e,minFilter:Sn,samples:le.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let ht=v.state.transmissionRenderTarget[W.id],gt=W.viewport||D;ht.setSize(gt.z*_.transmissionResolutionScale,gt.w*_.transmissionResolutionScale);let ft=_.getRenderTarget(),xt=_.getActiveCubeFace(),Et=_.getActiveMipmapLevel();_.setRenderTarget(ht),_.getClearColor(q),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),Vt&&lt.render(X);let It=_.toneMapping;_.toneMapping=fn;let Ct=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),v.setupLightsView(W),rt===!0&&vt.setGlobalState(_.clippingPlanes,W),Os(E,X,W),z.updateMultisampleRenderTarget(ht),z.updateRenderTargetMipmap(ht),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let re=0,de=k.length;re<de;re++){let pe=k[re],{object:ae,geometry:Rt,material:ie,group:Jt}=pe;if(ie.side===Ie&&ae.layers.test(W.layers)){let Ge=ie.side;ie.side=Re,ie.needsUpdate=!0,xl(ae,X,W,Rt,ie,Jt),ie.side=Ge,ie.needsUpdate=!0,Gt=!0}}Gt===!0&&(z.updateMultisampleRenderTarget(ht),z.updateRenderTargetMipmap(ht))}_.setRenderTarget(ft,xt,Et),_.setClearColor(q,Z),Ct!==void 0&&(W.viewport=Ct),_.toneMapping=It}function Os(E,k,X){let W=k.isScene===!0?k.overrideMaterial:null;for(let H=0,ht=E.length;H<ht;H++){let gt=E[H],{object:ft,geometry:xt,group:Et}=gt,It=gt.material;It.allowOverride===!0&&W!==null&&(It=W),ft.layers.test(X.layers)&&xl(ft,k,X,xt,It,Et)}}function xl(E,k,X,W,H,ht){E.onBeforeRender(_,k,X,W,H,ht),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(_,k,X,W,E,ht),H.transparent===!0&&H.side===Ie&&H.forceSinglePass===!1?(H.side=Re,H.needsUpdate=!0,_.renderBufferDirect(X,k,W,H,E,ht),H.side=en,H.needsUpdate=!0,_.renderBufferDirect(X,k,W,H,E,ht),H.side=Ie):_.renderBufferDirect(X,k,W,H,E,ht),E.onAfterRender(_,k,X,W,H,ht)}function Bs(E,k,X){k.isScene!==!0&&(k=ee);let W=M.get(E),H=v.state.lights,ht=v.state.shadowsArray,gt=H.state.version,ft=yt.getParameters(E,H.state,ht,k,X),xt=yt.getProgramCacheKey(ft),Et=W.programs;W.environment=E.isMeshStandardMaterial?k.environment:null,W.fog=k.fog,W.envMap=(E.isMeshStandardMaterial?tt:$).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Et===void 0&&(E.addEventListener("dispose",_n),Et=new Map,W.programs=Et);let It=Et.get(xt);if(It!==void 0){if(W.currentProgram===It&&W.lightsStateVersion===gt)return yl(E,ft),It}else ft.uniforms=yt.getUniforms(E),E.onBeforeCompile(ft,_),It=yt.acquireProgram(ft,xt),Et.set(xt,It),W.uniforms=ft.uniforms;let Ct=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ct.clippingPlanes=vt.uniform),yl(E,ft),W.needsLights=mh(E),W.lightsStateVersion=gt,W.needsLights&&(Ct.ambientLightColor.value=H.state.ambient,Ct.lightProbe.value=H.state.probe,Ct.directionalLights.value=H.state.directional,Ct.directionalLightShadows.value=H.state.directionalShadow,Ct.spotLights.value=H.state.spot,Ct.spotLightShadows.value=H.state.spotShadow,Ct.rectAreaLights.value=H.state.rectArea,Ct.ltc_1.value=H.state.rectAreaLTC1,Ct.ltc_2.value=H.state.rectAreaLTC2,Ct.pointLights.value=H.state.point,Ct.pointLightShadows.value=H.state.pointShadow,Ct.hemisphereLights.value=H.state.hemi,Ct.directionalShadowMap.value=H.state.directionalShadowMap,Ct.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ct.spotShadowMap.value=H.state.spotShadowMap,Ct.spotLightMatrix.value=H.state.spotLightMatrix,Ct.spotLightMap.value=H.state.spotLightMap,Ct.pointShadowMap.value=H.state.pointShadowMap,Ct.pointShadowMatrix.value=H.state.pointShadowMatrix),W.currentProgram=It,W.uniformsList=null,It}function vl(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Ji.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function yl(E,k){let X=M.get(E);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function dh(E,k,X,W,H){k.isScene!==!0&&(k=ee),z.resetTextureUnits();let ht=k.fog,gt=W.isMeshStandardMaterial?k.environment:null,ft=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:fi,xt=(W.isMeshStandardMaterial?tt:$).get(W.envMap||gt),Et=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,It=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ct=!!X.morphAttributes.position,Gt=!!X.morphAttributes.normal,re=!!X.morphAttributes.color,de=fn;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(de=_.toneMapping);let pe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ae=pe!==void 0?pe.length:0,Rt=M.get(W),ie=v.state.lights;if(rt===!0&&(Xt===!0||E!==U)){let Fe=E===U&&W.id===L;vt.setState(W,E,Fe)}let Jt=!1;W.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==ie.state.version||Rt.outputColorSpace!==ft||H.isBatchedMesh&&Rt.batching===!1||!H.isBatchedMesh&&Rt.batching===!0||H.isBatchedMesh&&Rt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Rt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Rt.instancing===!1||!H.isInstancedMesh&&Rt.instancing===!0||H.isSkinnedMesh&&Rt.skinning===!1||!H.isSkinnedMesh&&Rt.skinning===!0||H.isInstancedMesh&&Rt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Rt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Rt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Rt.instancingMorph===!1&&H.morphTexture!==null||Rt.envMap!==xt||W.fog===!0&&Rt.fog!==ht||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==vt.numPlanes||Rt.numIntersection!==vt.numIntersection)||Rt.vertexAlphas!==Et||Rt.vertexTangents!==It||Rt.morphTargets!==Ct||Rt.morphNormals!==Gt||Rt.morphColors!==re||Rt.toneMapping!==de||Rt.morphTargetsCount!==ae)&&(Jt=!0):(Jt=!0,Rt.__version=W.version);let Ge=Rt.currentProgram;Jt===!0&&(Ge=Bs(W,k,H));let wi=!1,We=!1,ji=!1,he=Ge.getUniforms(),ze=Rt.uniforms;if(Mt.useProgram(Ge.program)&&(wi=!0,We=!0,ji=!0),W.id!==L&&(L=W.id,We=!0),wi||U!==E){Mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),he.setValue(N,"projectionMatrix",E.projectionMatrix),he.setValue(N,"viewMatrix",E.matrixWorldInverse);let ke=he.map.cameraPosition;ke!==void 0&&ke.setValue(N,Wt.setFromMatrixPosition(E.matrixWorld)),le.logarithmicDepthBuffer&&he.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),U!==E&&(U=E,We=!0,ji=!0)}if(Rt.needsLights&&(ie.state.directionalShadowMap.length>0&&he.setValue(N,"directionalShadowMap",ie.state.directionalShadowMap,z),ie.state.spotShadowMap.length>0&&he.setValue(N,"spotShadowMap",ie.state.spotShadowMap,z),ie.state.pointShadowMap.length>0&&he.setValue(N,"pointShadowMap",ie.state.pointShadowMap,z)),H.isSkinnedMesh){he.setOptional(N,H,"bindMatrix"),he.setOptional(N,H,"bindMatrixInverse");let Fe=H.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),he.setValue(N,"boneTexture",Fe.boneTexture,z))}H.isBatchedMesh&&(he.setOptional(N,H,"batchingTexture"),he.setValue(N,"batchingTexture",H._matricesTexture,z),he.setOptional(N,H,"batchingIdTexture"),he.setValue(N,"batchingIdTexture",H._indirectTexture,z),he.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&he.setValue(N,"batchingColorTexture",H._colorsTexture,z));let je=X.morphAttributes;if((je.position!==void 0||je.normal!==void 0||je.color!==void 0)&&Ht.update(H,X,Ge),(We||Rt.receiveShadow!==H.receiveShadow)&&(Rt.receiveShadow=H.receiveShadow,he.setValue(N,"receiveShadow",H.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ze.envMap.value=xt,ze.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&k.environment!==null&&(ze.envMapIntensity.value=k.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=zm()),We&&(he.setValue(N,"toneMappingExposure",_.toneMappingExposure),Rt.needsLights&&ph(ze,ji),ht&&W.fog===!0&&Lt.refreshFogUniforms(ze,ht),Lt.refreshMaterialUniforms(ze,W,_t,et,v.state.transmissionRenderTarget[E.id]),Ji.upload(N,vl(Rt),ze,z)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ji.upload(N,vl(Rt),ze,z),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(N,"center",H.center),he.setValue(N,"modelViewMatrix",H.modelViewMatrix),he.setValue(N,"normalMatrix",H.normalMatrix),he.setValue(N,"modelMatrix",H.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Fe=W.uniformsGroups;for(let ke=0,Ba=Fe.length;ke<Ba;ke++){let si=Fe[ke];nt.update(si,Ge),nt.bind(si,Ge)}}return Ge}function ph(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function mh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,k,X){let W=M.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),M.get(E.texture).__webglTexture=k,M.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let X=M.get(E);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};let gh=N.createFramebuffer();this.setRenderTarget=function(E,k=0,X=0){C=E,P=k,F=X;let W=null,H=!1,ht=!1;if(E){let ft=M.get(E);if(ft.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(N.FRAMEBUFFER,ft.__webglFramebuffer),D.copy(E.viewport),B.copy(E.scissor),V=E.scissorTest,Mt.viewport(D),Mt.scissor(B),Mt.setScissorTest(V),L=-1;return}else if(ft.__webglFramebuffer===void 0)z.setupRenderTarget(E);else if(ft.__hasExternalTextures)z.rebindTextures(E,M.get(E.texture).__webglTexture,M.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let It=E.depthTexture;if(ft.__boundDepthTexture!==It){if(It!==null&&M.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(E)}}let xt=E.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ht=!0);let Et=M.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Et[k])?W=Et[k][X]:W=Et[k],H=!0):E.samples>0&&z.useMultisampledRTT(E)===!1?W=M.get(E).__webglMultisampledFramebuffer:Array.isArray(Et)?W=Et[X]:W=Et,D.copy(E.viewport),B.copy(E.scissor),V=E.scissorTest}else D.copy(J).multiplyScalar(_t).floor(),B.copy(Q).multiplyScalar(_t).floor(),V=pt;if(X!==0&&(W=gh),Mt.bindFramebuffer(N.FRAMEBUFFER,W)&&Mt.drawBuffers(E,W),Mt.viewport(D),Mt.scissor(B),Mt.setScissorTest(V),H){let ft=M.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,ft.__webglTexture,X)}else if(ht){let ft=k;for(let xt=0;xt<E.textures.length;xt++){let Et=M.get(E.textures[xt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+xt,Et.__webglTexture,X,ft)}}else if(E!==null&&X!==0){let ft=M.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ft.__webglTexture,X)}L=-1},this.readRenderTargetPixels=function(E,k,X,W,H,ht,gt,ft=0){if(!(E&&E.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=M.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(xt=xt[gt]),xt){Mt.bindFramebuffer(N.FRAMEBUFFER,xt);try{let Et=E.textures[ft],It=Et.format,Ct=Et.type;if(!le.textureFormatReadable(It)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(Ct)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-W&&X>=0&&X<=E.height-H&&(E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ft),N.readPixels(k,X,W,H,st.convert(It),st.convert(Ct),ht))}finally{let Et=C!==null?M.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(N.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(E,k,X,W,H,ht,gt,ft=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=M.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(xt=xt[gt]),xt)if(k>=0&&k<=E.width-W&&X>=0&&X<=E.height-H){Mt.bindFramebuffer(N.FRAMEBUFFER,xt);let Et=E.textures[ft],It=Et.format,Ct=Et.type;if(!le.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Gt),N.bufferData(N.PIXEL_PACK_BUFFER,ht.byteLength,N.STREAM_READ),E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ft),N.readPixels(k,X,W,H,st.convert(It),st.convert(Ct),0);let re=C!==null?M.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(N.FRAMEBUFFER,re);let de=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await xc(N,de,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Gt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ht),N.deleteBuffer(Gt),N.deleteSync(de),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,X=0){let W=Math.pow(2,-X),H=Math.floor(E.image.width*W),ht=Math.floor(E.image.height*W),gt=k!==null?k.x:0,ft=k!==null?k.y:0;z.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,gt,ft,H,ht),Mt.unbindTexture()};let _h=N.createFramebuffer(),xh=N.createFramebuffer();this.copyTextureToTexture=function(E,k,X=null,W=null,H=0,ht=null){ht===null&&(H!==0?(zi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=H,H=0):ht=0);let gt,ft,xt,Et,It,Ct,Gt,re,de,pe=E.isCompressedTexture?E.mipmaps[ht]:E.image;if(X!==null)gt=X.max.x-X.min.x,ft=X.max.y-X.min.y,xt=X.isBox3?X.max.z-X.min.z:1,Et=X.min.x,It=X.min.y,Ct=X.isBox3?X.min.z:0;else{let je=Math.pow(2,-H);gt=Math.floor(pe.width*je),ft=Math.floor(pe.height*je),E.isDataArrayTexture?xt=pe.depth:E.isData3DTexture?xt=Math.floor(pe.depth*je):xt=1,Et=0,It=0,Ct=0}W!==null?(Gt=W.x,re=W.y,de=W.z):(Gt=0,re=0,de=0);let ae=st.convert(k.format),Rt=st.convert(k.type),ie;k.isData3DTexture?(z.setTexture3D(k,0),ie=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(z.setTexture2DArray(k,0),ie=N.TEXTURE_2D_ARRAY):(z.setTexture2D(k,0),ie=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let Jt=N.getParameter(N.UNPACK_ROW_LENGTH),Ge=N.getParameter(N.UNPACK_IMAGE_HEIGHT),wi=N.getParameter(N.UNPACK_SKIP_PIXELS),We=N.getParameter(N.UNPACK_SKIP_ROWS),ji=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,pe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Et),N.pixelStorei(N.UNPACK_SKIP_ROWS,It),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ct);let he=E.isDataArrayTexture||E.isData3DTexture,ze=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let je=M.get(E),Fe=M.get(k),ke=M.get(je.__renderTarget),Ba=M.get(Fe.__renderTarget);Mt.bindFramebuffer(N.READ_FRAMEBUFFER,ke.__webglFramebuffer),Mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ba.__webglFramebuffer);for(let si=0;si<xt;si++)he&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,M.get(E).__webglTexture,H,Ct+si),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,M.get(k).__webglTexture,ht,de+si)),N.blitFramebuffer(Et,It,gt,ft,Gt,re,gt,ft,N.DEPTH_BUFFER_BIT,N.NEAREST);Mt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||M.has(E)){let je=M.get(E),Fe=M.get(k);Mt.bindFramebuffer(N.READ_FRAMEBUFFER,_h),Mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,xh);for(let ke=0;ke<xt;ke++)he?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,je.__webglTexture,H,Ct+ke):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,je.__webglTexture,H),ze?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.__webglTexture,ht,de+ke):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Fe.__webglTexture,ht),H!==0?N.blitFramebuffer(Et,It,gt,ft,Gt,re,gt,ft,N.COLOR_BUFFER_BIT,N.NEAREST):ze?N.copyTexSubImage3D(ie,ht,Gt,re,de+ke,Et,It,gt,ft):N.copyTexSubImage2D(ie,ht,Gt,re,Et,It,gt,ft);Mt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ze?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(ie,ht,Gt,re,de,gt,ft,xt,ae,Rt,pe.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(ie,ht,Gt,re,de,gt,ft,xt,ae,pe.data):N.texSubImage3D(ie,ht,Gt,re,de,gt,ft,xt,ae,Rt,pe):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ht,Gt,re,gt,ft,ae,Rt,pe.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ht,Gt,re,pe.width,pe.height,ae,pe.data):N.texSubImage2D(N.TEXTURE_2D,ht,Gt,re,gt,ft,ae,Rt,pe);N.pixelStorei(N.UNPACK_ROW_LENGTH,Jt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ge),N.pixelStorei(N.UNPACK_SKIP_PIXELS,wi),N.pixelStorei(N.UNPACK_SKIP_ROWS,We),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ji),ht===0&&k.generateMipmaps&&N.generateMipmap(ie),Mt.unbindTexture()},this.initRenderTarget=function(E){M.get(E).__webglFramebuffer===void 0&&z.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?z.setTextureCube(E,0):E.isData3DTexture?z.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?z.setTexture2DArray(E,0):z.setTexture2D(E,0),Mt.unbindTexture()},this.resetState=function(){P=0,F=0,C=null,Mt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var Jc=`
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
}`,$c=`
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
`,Kc=`
uniform vec3 uL;uniform vec3 uGlow;
varying vec3 vR;varying vec3 vN;varying vec2 vU;varying vec3 vW;varying vec3 vBR;
float lit(vec3 n,float sh){return smoothstep(sh-.05,sh+.05,dot(n,uL));}
vec3 shd(vec3 c){float l=dot(c,vec3(.3,.59,.11));return mix(c*vec3(.66,.6,.74),c*vec3(.8,.72,.86),l)+vec3(.012,.008,.022);}
float rim(vec3 n){vec3 v=normalize(cameraPosition-vW);return smoothstep(.62,.8,1.-abs(dot(n,v)))*smoothstep(-.1,.5,dot(n,uL)+.35);}
/* Haaransatz rund um den Kopf, p im Ruhemaß */
float hl(vec3 p){float a=abs(atan(p.x,p.z+.032));float y=mix(1.522,1.492,smoothstep(0.,.75,a));y=mix(y,1.452,smoothstep(.75,1.1,a));y=mix(y,1.41,smoothstep(1.1,1.5,a));y=mix(y,1.372,smoothstep(1.5,1.82,a));return p.y-y;}
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
`,jc=`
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
}`,Qc=`uniform vec3 uC;uniform vec3 uHair;uniform vec3 uU;uniform vec3 uNail;uniform float uScalp;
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
  vec3 o=mix(shd(c),c,s)+c*rim(n)*.1;gl_FragColor=vec4(o,1.);}`,th=`uniform sampler2D uT;uniform vec3 uC;uniform vec3 uHair;uniform vec3 uBrow;uniform vec3 uEye;uniform vec3 uEye2;uniform vec3 uLip;uniform vec4 uMk;uniform vec3 uMkC;uniform float uScalp;uniform float uFr;uniform float uBlush;uniform float uBeard;uniform float uLash;uniform float uLen;uniform int uMark;uniform float uIris;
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
  if(a<.4)discard;gl_FragColor=vec4(c,1.);}`,eh=`uniform vec3 uHair;uniform vec3 uTip;uniform vec3 uStr;uniform vec4 uHp;
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;
  float k=vU.y;vec3 c=uHair;
  c=mix(c,uTip,smoothstep(uHp.x,uHp.x+.35,k)*uHp.y);
  float id=floor(vBR.x*7.+.5);c=mix(c,uStr,step(1.-uHp.z*.5,h1(vec2(id,3.))));
  float st=.93+.12*ns(vec2(vU.x*26.+id*9.,k*2.));c*=st;
  float s=lit(n,.05);vec3 o=mix(shd(c)*.94,c,s);
  float y=vR.y+.006*(ns(vec2(vU.x*40.+id*5.,1.))-.5)*4.;
  float ring=smoothstep(1.487,1.494,y)*(1.-smoothstep(1.508,1.518,y))*step(.0,vBR.y)*smoothstep(.1,.45,dot(n,normalize(cameraPosition-vW)))*step(.32,ns(vec2(vU.x*34.+id*3.,7.)));
  o=mix(o,mix(c,vec3(1.),.42),ring*.75*uHp.w);
  o+=c*rim(n)*.18;gl_FragColor=vec4(o,1.);}`,Us=`uniform int uK;uniform vec4 uA;uniform vec4 uBb;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;uniform vec3 uTr;uniform int uP;uniform float uPs;uniform int uD;uniform float uRib;uniform sampler2D uDec;uniform float uDecOn;uniform float uNeon;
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
  gl_FragColor=vec4(o,1.);}`,nh=`uniform vec3 uC;uniform int uK;uniform vec4 uA;uniform vec4 uBb;uniform int uM;uniform float uHl;
void main(){vec3 p=vBR;if(uHl>.5&&p.y>1.33&&hl(p)>0.)discard;
  if(uM==1){if(cut(uK,vR,uA,uBb)<.0)discard;}
  hide(p);gl_FragColor=vec4(uC,1.);}`;var At=Math.sin,Mi=Math.cos,km=Math.PI*2,pn=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),oe=(i,t,e)=>{let n={};return["Index","Middle","Ring","Little"].forEach((s,r)=>{[1,2,3].forEach(a=>{n[i+s+a]=[0,a===1?(i==="L_"?-1:1)*(e||0)*(r-1.4)*-.13:0,(i==="L_"?-1:1)*t*(a===1?.7:1)*(1+r*.08)]})}),n[i+"Thumb1"]=[0,(i==="L_"?-1:1)*.25,0],n[i+"Thumb2"]=[0,(i==="L_"?-1:1)*t*.5,0],n},we=i=>{let t=At(i*1.7);return{C_Spine:[.01*t,0,-.05+.012*At(i*.7)],C_Chest:[-.02+.012*t,0,-.035],C_UpperChest:[-.015+.01*t,0,-.02-.01*At(i*.7)],C_Neck:[.03,0,0],C_Head:[-.02+.012*At(i*.9),.03*At(i*.43),.06+.02*At(i*.6)],L_Shoulder:[0,0,.02*t-.03],R_Shoulder:[0,0,-.02*t+.03],L_UpperArm:[.1,.1,-1.31-.02+.02*t],R_UpperArm:[.1,-.1,1.31+.06-.02*t],L_LowerArm:[0,-.34,-.06],R_LowerArm:[0,.3,.03],L_Hand:[0,0,-.05],R_Hand:[0,0,.05],C_Hips:[0,.03,.045],L_UpperLeg:[-.02,.16,.075],R_UpperLeg:[-.07,-.2,-.105],L_LowerLeg:[.02,0,0],R_LowerLeg:[.1,0,0],L_Foot:[0,.14,-.12],R_Foot:[-.03,-.16,.06],...oe("L_",.28),...oe("R_",.28)}},Vm=i=>{let t=At(i*11)*.5+At(i*7.3+1)*.5,e=Math.max(0,t),n=Math.floor(i*4.5)%4;return{MTH_A:n===0?e*.8:.15*e,MTH_O:n===1?e*.7:0,MTH_E:n===2?e*.7:0,MTH_I:n===3?e*.7:0,MTH_Fun:.35,BRW_Fun:.4+.3*At(i*2)}},Ns={MTH_Fun:.6,BRW_Fun:.4},Fn={idle:(i,t)=>({r:we(t),hip:[.006*At(t*.7),0,0],f:Ns}),wave:(i,t)=>{let e=we(t),n=pn(0,.35,i)*(1-pn(2.2,2.7,i)),s=At(i*11)*.32*n;return Object.assign(e,oe("R_",.28*(1-n),n)),e.R_UpperArm=[.06-.3*n,-.12-.3*n,1.31-1.42*n],e.R_LowerArm=[-.2*n,.28+.1*n,.04-1.45*n+s],e.R_Hand=[0,0,s*.5],e.C_Head=[-.03,-.05,-.09*n],e.C_Chest=[-.02,0,.03*n],{r:e,hip:[.01*n,0,0],f:{MTH_Joy:.85*n,EYE_Joy:i>.9&&i<1.7?.95:0,BRW_Joy:.7*n,MTH_Fun:.5}}},talk:(i,t)=>{let e=we(t),n=.5+.5*At(i*1.7),s=.5+.5*At(i*1.7+1.9);return e.L_UpperArm=[-.1,.05,-1.31+.12+.12*n],e.L_LowerArm=[-.35*n,-1-.5*n,.1],e.L_Hand=[-.6*n,0,.1],e.R_UpperArm=[-.05,-.08,1.31-.08-.1*s],e.R_LowerArm=[-.2*s,.65+.45*s,-.05],e.R_Hand=[-.4*s,0,0],Object.assign(e,oe("L_",.15,.5),oe("R_",.2,.4)),e.C_Head=[.04*At(i*3.1),.07*At(i*1.3),.05*At(i*1.9)],{r:e,hip:[.008*At(i*1.1),0,0],f:Vm(i)}},walk:(i,t,e)=>{let n=(e.ph!=null?e.ph:i*1.75)*km,s=we(t),r=e.amp??1;for(let[a,o]of[["L_",0],["R_",Math.PI]]){let c=n+o,l=At(c),u=Math.max(0,Mi(c)),d=a==="L_"?1:-1;s[a+"UpperLeg"]=[-.44*r*l-.06,d*.02,d*.015],s[a+"LowerLeg"]=[(.1+.95*u*u*1+.1*Math.max(0,-l))*r,0,0],s[a+"Foot"]=[(.02-.22*Math.max(0,l)+.42*Math.max(0,-l)*(1-u))*r,d*.03,0],s[a+"ToeBase"]=[-.35*Math.max(0,-l)*(1-u)*r,0,0],s[a+"UpperArm"]=[.05,d*.1,-d*(1.31+.02)];let p=-l*.5*r;s[a+"UpperArm"]=[-p*0+.04,d*.05-d*0,-d*1.31],s[a+"Shoulder"]=[0,-d*p*.22,0],s[a+"UpperArm"][0]=p,s[a+"LowerArm"]=[0,-d*(.42-.28*l),0]}return s.C_Hips=[.035,-.09*At(n)*r,.03*Mi(n)*r],s.C_Spine=[0,.05*At(n)*r,-.015*Mi(n)],s.C_Chest=[-.02,.09*At(n)*r,-.015*Mi(n)],s.C_Head=[-.02+.012*Mi(2*n),-.05*At(n)*r,0],{r:s,hip:[0,-.012*r+.014*Mi(2*n+Math.PI)*r*-1-.006,0],f:Ns,fast:1}},cheer:(i,t)=>{let e=we(t),n=Math.abs(At(i*6)),s=pn(0,.25,i);e.L_UpperArm=[0,0,-1.31+2.35*s],e.R_UpperArm=[0,0,1.31-2.35*s],e.L_LowerArm=[0,-.3,.35+.25*At(i*12)],e.R_LowerArm=[0,.3,-.35-.25*At(i*12)],Object.assign(e,oe("L_",1.2),oe("R_",1.2));let r=(1-n)*.35;for(let a of["L_","R_"])e[a+"UpperLeg"]=[-r,a==="L_"?.1:-.1,a==="L_"?.06:-.06],e[a+"LowerLeg"]=[r*2,0,0],e[a+"Foot"]=[-r+n*.5,0,0];return e.C_Head=[-.12,0,.06*At(i*6)],{r:e,hip:[0,n*.1-(1-n)*.022,0],f:{MTH_Joy:1,EYE_Joy:1,BRW_Joy:1}}},pat:(i,t)=>{let e=we(t);return e.C_Head=[.14,.05*At(i*3),.14*At(i*3.2)],e.C_Neck=[.1,0,0],e.L_UpperArm=[-.35,.2,-1.31+.05],e.L_LowerArm=[-.3,-1.75,.1],e.R_UpperArm=[-.35,-.2,1.31-.05],e.R_LowerArm=[-.3,1.75,-.1],Object.assign(e,oe("L_",.7),oe("R_",.7)),{r:e,hip:[0,0,0],f:{EYE_Joy:1,MTH_Fun:1,BRW_Joy:.8}}},tickle:(i,t)=>{let e=we(t),n=At(i*24)*.04;return e.C_Spine=[.22,0,n],e.C_Chest=[.1,.06*At(i*9),-n],e.C_Head=[-.2,.08*At(i*7),n*2],e.L_UpperArm=[-.5,.35,-1.31+.1],e.L_LowerArm=[-.2,-2.05,0],e.R_UpperArm=[-.5,-.35,1.31-.1],e.R_LowerArm=[-.2,2.05,0],e.L_UpperLeg=[-.2,-.12,0],e.L_LowerLeg=[.35,0,0],{r:e,hip:[n*.3,-.012,0],f:{EYE_Joy:1,MTH_Joy:.7+.3*At(i*18),BRW_Sorrow:.4}}},surprise:(i,t)=>{let e=we(t),n=pn(0,.15,i);return e.C_Spine=[-.08*n,0,0],e.C_Head=[-.08*n,0,0],e.L_UpperArm=[-.3*n,.1,-1.31+.35*n],e.L_LowerArm=[-.6*n,-1.6*n-.2,0],e.R_UpperArm=[-.3*n,-.1,1.31-.35*n],e.R_LowerArm=[-.6*n,1.6*n+.2,0],Object.assign(e,oe("L_",.1,1),oe("R_",.1,1)),{r:e,hip:[0,.012*n,-.01],f:{EYE_Surprised:1,MTH_Surprised:.8,BRW_Surprised:1}}},five:(i,t)=>{let e=we(t),n=pn(0,.2,i);return e.R_UpperArm=[-.9*n,-.35*n,1.31-1.35*n],e.R_LowerArm=[0,.5,-1.15*n],e.R_Hand=[-.35*n,0,0],Object.assign(e,oe("R_",.02,.5)),{r:e,hip:[0,0,.01],f:{MTH_Joy:1,BRW_Joy:.6,EYE_Joy:i>.5?1:0}}},think:(i,t)=>{let e=we(t);return e.R_UpperArm=[-.75,-.5,1.31-.12],e.R_LowerArm=[0,2.25,-.25],e.L_UpperArm=[-.45,.4,-1.31+.02],e.L_LowerArm=[0,-1.55,0],e.C_Head=[-.06,.18,.1],Object.assign(e,oe("R_",.9),oe("L_",.5)),{r:e,hip:[.01,0,0],f:{MTH_Small:.6,BRW_Surprised:.3}}},stretch:(i,t)=>{let e=we(t),n=pn(0,.8,i)*(1-pn(3,3.6,i)),s=At(i*1.6)*.12*n;return e.L_UpperArm=[0,0,-1.31+2.6*n],e.R_UpperArm=[0,0,1.31-2.6*n],e.L_LowerArm=[0,-.2,.35*n],e.R_LowerArm=[0,.2,-.35*n],e.C_Spine=[-.08*n,0,s],e.C_Chest=[-.08*n,0,s],e.C_Head=[-.18*n,0,-s],e.L_Foot=[.35*n,.1,0],e.R_Foot=[.35*n,-.1,0],{r:e,hip:[0,.03*n,0],f:{EYE_Close:n>.6?1:0,MTH_O:.5*n}}},dance:(i,t)=>{let e=i*5.2,n=we(t),s=At(e),r=Math.abs(At(e));n.C_Hips=[0,.16*At(e*.5),.1*s],n.C_Spine=[.02,0,-.1*s],n.C_Chest=[0,-.16*At(e*.5),-.05*s],n.C_Head=[.05*Mi(e*2),.08*s,.09*s];let a=.5+.5*At(e*.25);n.L_UpperArm=[-.3,.2,-1.31+.5+1.1*a*(.5+.5*s)],n.L_LowerArm=[-.6,-1.35,.4*s],n.R_UpperArm=[-.3,-.2,1.31-.5-1.1*a*(.5-.5*s)],n.R_LowerArm=[-.6,1.35,.4*s],Object.assign(n,oe("L_",.9),oe("R_",.9));let o=r*.2;for(let c of["L_","R_"]){let l=c==="L_"?1:-1,u=Math.max(0,l*s)*.5;n[c+"UpperLeg"]=[-o-u*.5,l*.14,l*.09-.1*s],n[c+"LowerLeg"]=[o*2+u,0,0],n[c+"Foot"]=[-o+u*.4,l*.1,.1*s-l*.09]}return{r:n,hip:[.035*s,-.018*r,0],f:{MTH_Joy:.8,BRW_Joy:.6,EYE_Joy:At(e*.25)>.6?1:0}}},sit:(i,t,e)=>{let n=we(t),s=e.type?1:0;for(let[r,a]of[["L_",1],["R_",-1]])n[r+"UpperLeg"]=[-1.48,a*.08,a*.02],n[r+"LowerLeg"]=[1.45,0,0],n[r+"Foot"]=[.02,0,0],n[r+"UpperArm"]=[-.55-(s?.12:0),a*.1,-a*(1.31-.05)],n[r+"LowerArm"]=[-.1,-a*(s?1.05:.75),s?a*.02:0];return s&&(n.L_Hand=[0,0,-.15+.08*At(i*13)],n.R_Hand=[0,0,.15-.08*At(i*11+1)],n.C_Head=[.12,.1*At(i*.4),0],n.C_Spine=[.08,0,0]),Object.assign(n,oe("L_",.35),oe("R_",.35)),{r:n,hip:[0,e.y??-.44,e.z??0],f:s?{MTH_Fun:.3,BRW_Fun:.3}:Ns}},lounge:(i,t,e)=>{let n=we(t);n.C_Hips=[-.55,0,0],n.C_Spine=[.12,0,0],n.C_Neck=[.2,0,0],n.C_Head=[.15,0,.04*At(t*.8)];for(let[s,r]of[["L_",1],["R_",-1]])n[s+"UpperLeg"]=[-.95-(r>0?.2:0),r*.1,r*.08],n[s+"LowerLeg"]=[1.2+(r>0?.25:0),0,0],n[s+"Foot"]=[.1,0,0],n[s+"UpperArm"]=[-.3,r*.2,-r*(1.31-.35)],n[s+"LowerArm"]=[-.3,-r*(e.pad?1.5:1.1),0];return e.pad&&(Object.assign(n,oe("L_",.7),oe("R_",.7)),n.L_Thumb2=[0,-.3+.2*At(i*15),0],n.R_Thumb2=[0,.3-.2*At(i*12),0]),{r:n,hip:[0,e.y??-.55,e.z??0],f:e.pad?{MTH_Joy:.4+.4*Math.max(0,At(i*1.1)),BRW_Angry:.3}:Ns}},sleep:(i,t,e)=>{let n=we(t),s=At(t*1.1);return n.C_Hips=[-Math.PI/2,0,0],n.C_Spine=[.02+.02*s,0,0],n.C_Chest=[.02*s,0,0],n.C_Neck=[.15,0,0],n.C_Head=[.1,.35,0],n.L_UpperArm=[-.2,.1,-1.31+.1],n.L_LowerArm=[0,-1.4,.3],n.R_UpperLeg=[-.35,-.1,-.05],n.R_LowerLeg=[.6,0,0],{r:n,hip:[0,e.y??-.8,e.z??0],f:{EYE_Close:1,MTH_Fun:.5}}},guitar:(i,t,e)=>{let n=e.sit===!1?Fn.idle(i,t):Fn.sit(i,t,e),s=n.r;return s.L_UpperArm=[-.45,.35,-1.31+.55],s.L_LowerArm=[-.9,-1.75,0],s.R_UpperArm=[-.35,-.25,1.31-.25],s.R_LowerArm=[-.35+.16*At(i*9),1.5,0],s.C_Head=[.1,.14,.07*At(i*2.2)],Object.assign(s,oe("L_",.9),oe("R_",.6)),n.f={EYE_Joy:At(i*.6)>.5?1:0,MTH_Fun:.8},n},read:(i,t,e)=>{let n=e.sit===!1?Fn.idle(i,t):Fn.sit(i,t,e),s=n.r;for(let[r,a]of[["L_",1],["R_",-1]])s[r+"UpperArm"]=[-.5,a*.3,-a*(1.31-.1)],s[r+"LowerArm"]=[-.5,-a*1.55,0];return s.C_Head=[.28,.05*At(i*.8),0],Object.assign(s,oe("L_",.6),oe("R_",.6)),n.f={MTH_Fun:.3},n},water:(i,t)=>{let e=we(t);return e.C_Spine=[.12,0,0],e.R_UpperArm=[-.9,-.2,1.31-.45],e.R_LowerArm=[0,.75+.1*At(i*2),0],e.R_Hand=[.4+.15*At(i*2),0,0],Object.assign(e,oe("R_",1.1)),e.C_Head=[.18,-.15,0],{r:e,hip:[0,0,0],f:Ns}},hold:(i,t)=>{let e=we(t);for(let[n,s]of[["L_",1],["R_",-1]])e[n+"UpperArm"]=[-.6,s*.25,-s*(1.31-.05)],e[n+"LowerArm"]=[-.15,-s*1.65,0];return e.C_Head=[.14,0,.1*At(i*1.6)],e.C_Chest=[0,.05*At(i*1.6),0],Object.assign(e,oe("L_",.7),oe("R_",.7)),{r:e,hip:[.01*At(i*1.6),0,0],f:{EYE_Joy:1,MTH_Fun:.9}}},skate:(i,t)=>{let e=we(t);e.C_Hips=[.1,1.1,0],e.C_Spine=[.15,0,0],e.C_Neck=[0,-.5,0],e.C_Head=[-.1,-.5,0];for(let[n,s]of[["L_",1],["R_",-1]])e[n+"UpperLeg"]=[-.45,s*.2,s*.22],e[n+"LowerLeg"]=[.85,0,0],e[n+"Foot"]=[-.35,0,-s*.2],e[n+"UpperArm"]=[0,0,-s*(1.31-.75+.15*At(i*3))],e[n+"LowerArm"]=[0,-s*.35,0];return{r:e,hip:[0,-.09+.01*At(i*4),0],f:{MTH_Joy:.9,BRW_Fun:.8}}},kick:(i,t)=>{let e=we(t),n=i%1.6/1.6,s=pn(.1,.3,n)*(1-pn(.3,.42,n)),r=pn(.32,.45,n)*(1-pn(.6,.85,n));return e.R_UpperLeg=[.5*s-.8*r,-.05,-.04],e.R_LowerLeg=[1.1*s+.1,0,0],e.L_LowerLeg=[.15,0,0],e.L_UpperLeg=[-.08,.05,.03],e.L_UpperArm=[-.4*s+.3*r,.1,-1.31+.35],e.R_UpperArm=[.4*s-.3*r,-.1,1.31-.35],{r:e,hip:[.015,-.008,0],f:{MTH_Joy:.5+.5*r,BRW_Fun:.6}}}};var ih=[["koerper","Körper",[["groesse","Körpergröße"],["breite","Statur"],["muskel","Muskeln"],["schulter","Schulterbreite"],["brustkorb","Brustkorb"],["brust","Brust"],["taille","Taille"],["bauch","Bauch"],["huefte","Hüfte"],["rumpf","Oberkörperlänge"]]],["kopf","Kopf und Hals",[["kopf","Kopfgröße"],["halsL","Halslänge"],["halsD","Halsdicke"]]],["gesicht","Gesicht",[["gesichtB","Gesichtsbreite"],["kiefer","Kiefer"],["kinn","Kinnlänge"],["wangen","Wangen"],["nase","Nase"],["mundB","Mundbreite"],["mundY","Mundhöhe"],["ohr","Ohrgröße"],["ohrS","Spitze Ohren"]]],["augen","Augen",[["augeG","Augengröße"],["augeH","Augenöffnung"],["augeA","Augenabstand"],["augeY","Augenhöhe"],["augeN","Augenneigung"],["braueY","Brauenhöhe"],["braueD","Brauendicke"],["braueN","Brauenneigung"]]],["arme","Arme und Hände",[["armO","Oberarmlänge"],["armU","Unterarmlänge"],["armD","Oberarmdicke"],["armUD","Unterarmdicke"],["hand","Handgröße"],["finger","Fingerlänge"],["fingerD","Fingerdicke"]]],["beine","Beine und Füße",[["beinO","Oberschenkellänge"],["beinU","Unterschenkellänge"],["beinD","Oberschenkeldicke"],["wade","Wadendicke"],["fussL","Fußlänge"],["fussB","Fußbreite"],["zeh","Zehenlänge"],["zehB","Zehenbreite"]]]];function il(i){let t=(et,_t)=>1+((i[et]??.5)*2-1)*_t,e={},n={},s={},r={},a=t("breite",.16),o=t("muskel",.13),c=t("groesse",.13),l=1.12,u=l*t("beinO",.16),d=l*t("beinU",.16),p=t("rumpf",.1),m=a*t("brustkorb",.13)*Math.sqrt(o),b=a*t("huefte",.17),g=a*t("taille",.18),f=t("bauch",.24);e.C_Hips=[b,1,1+(b-1)*.8],e.C_Spine=[g,1,(1+(g-1)*.8)*(1+(f-1)*.9)],e.C_Chest=[(g+m)/2,1,(1+((g+m)/2-1)*.8)*(1+(f-1)*.25)],e.C_UpperChest=[m,1,1+(m-1)*.85];let h=.72+(i.brust??.5)*.66;e.L_Bust1=e.R_Bust1=[Math.sqrt(h),h>1?1+(h-1)*.5:1,h],s.L_Bust1=[(m-1)*.045,0,-(1-h)*.03],s.R_Bust1=[-(m-1)*.045,0,-(1-h)*.03];let w=1.05*t("schulter",.42)*a;n.L_UpperArm=n.R_UpperArm=[w,1,1],n.L_Shoulder=n.R_Shoulder=[1+(w-1)*.5,1,1],e.L_Shoulder=e.R_Shoulder=[1+(w-1)*.6,1,1+(m-1)*.6];for(let et of["C_Spine","C_Chest","C_UpperChest"])n[et]=[1,p,1];n.C_Neck=[1,1+(p-1)*.5,1];let y=t("halsL",.3),x=t("halsD",.25)*Math.sqrt(o),v=t("kopf",.17)*.865;e.C_Neck=[x,y,x],n.C_Head=[1,y,1],e.C_Head=[v,v,v],n.L_FaceEye=n.R_FaceEye=[v,v,v],e.L_FaceEye=e.R_FaceEye=[v,v,v];let T=t("armO",.18),A=t("armU",.18),R=t("armD",.28)*a*o,_=t("armUD",.25)*Math.sqrt(a)*o,S=t("hand",.24),P=t("finger",.28),F=t("fingerD",.3),C=t("fussL",.22),L=t("fussB",.24),U=t("zeh",.7),D=t("zehB",.22),B=t("beinD",.24)*a*Math.sqrt(o),V=t("wade",.24)*Math.sqrt(a)*Math.sqrt(o);for(let et of["L_","R_"]){e[et+"UpperArm"]=[T,R,R],e[et+"LowerArm"]=[A,_,_],n[et+"LowerArm"]=[T,1,1],n[et+"Hand"]=[A,1,1],e[et+"Hand"]=[S,S,S];for(let _t of["Thumb","Index","Middle","Ring","Little"])for(let Tt of[1,2,3])e[et+_t+Tt]=[S*(Tt<4?P:1),S*F,S*F],n[et+_t+Tt]=Tt===1?[S,S,S]:[S*P,S,S];e[et+"UpperLeg"]=[B,u,B],e[et+"LowerLeg"]=[V,d,V],n[et+"LowerLeg"]=[1,u,u],n[et+"Foot"]=[1,d,d],n[et+"UpperLeg"]=[1+(b-1)*.8,1,1],e[et+"Foot"]=[L,1,C],n[et+"ToeBase"]=[L,1,C],e[et+"ToeBase"]=[L*D,1,U]}let q=.036+.85935-.49457+0,Z=.08612+(.49457-.08612)*d+(.85935-.49457)*u+(.89538-.85935),K=Z+(1.27985-.89538)*p+.0712*y+.2*v;return{own:e,len:n,off:s,kid:r,hip:Z,h:K*c,g:c}}var sh=(document.currentScript&&document.currentScript.src||"").replace(/[^/]*$/,""),Yt=null,sl=null,bi=null,ye=i=>{let t=parseInt(String(i||"#888888").slice(1),16);return new G((t>>16)/255,(t>>8&255)/255,(t&255)/255)},hl=(i,t,e)=>Math.max(t,Math.min(e,i)),Ut=(i,t,e)=>i+(t-i)*e,Nt=(i,t,e)=>(e=hl((e-i)/(t-i),0,1),e*e*(3-2*e));function ch(){return sl||(sl=(async()=>{let[i,t]=await Promise.all([fetch(sh+"figur.bin").then(c=>{if(!c.ok)throw Error("figur "+c.status);return c.arrayBuffer()}),new Promise((c,l)=>{let u=new Image;u.onload=()=>c(u),u.onerror=()=>l(Error("gesicht")),u.src=sh+"gesicht.webp"})]),e=new Uint32Array(i,0,1)[0],n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,e))),s=4+e,r=n.q,a={};for(let c in n.parts){let l=n.parts[c],u=l.v,d=new Float32Array(new Int16Array(i.slice(s+l.pos[0],s+l.pos[0]+u*6))).map(m=>m*r),p={v:u,pos:d,nor:new Float32Array(new Int8Array(i,s+l.nor[0],u*3)).map(m=>m/127),uv:new Float32Array(new Uint16Array(i.slice(s+l.uv[0],s+l.uv[0]+u*4))).map(m=>m/65535),ji:new Uint8Array(i,s+l.ji[0],u*4),jw:new Uint8Array(i,s+l.jw[0],u*4),idx:new Uint16Array(i.slice(s+l.idx[0],s+l.idx[0]+l.idx[1]*2)),str:l.str,mo:{}};for(let m in l.mo||{}){let[b,g]=l.mo[m];p.mo[m]=[new Uint16Array(i.slice(s+b[0],s+b[0]+b[1]*2)),new Float32Array(new Int16Array(i.slice(s+g[0],s+g[0]+g[1]*2))).map(f=>f*r)]}a[c]=p}Yt={bones:n.bones,parts:a,bi:Object.fromEntries(n.bones.map((c,l)=>[c[0],l])),morphs:n.morphs};let o=Yt.tex=new Ce(t);return o.flipY=!1,o.colorSpace=an,o.generateMipmaps=!0,o.minFilter=Sn,o.magFilter=Me,o.anisotropy=4,o.needsUpdate=!0,Hm(a.koerper),Yt})().catch(i=>{throw sl=null,i}))}function Hm(i){let t=new Map,e=new Uint16Array(i.v),n=[],s=[];for(let o=0;o<i.v;o++){let c=Math.round(i.pos[o*3]*2e4)+"_"+Math.round(i.pos[o*3+1]*2e4)+"_"+Math.round(i.pos[o*3+2]*2e4),l=t.get(c);l===void 0&&(l=n.length/3,t.set(c,l),n.push(i.pos[o*3],i.pos[o*3+1],i.pos[o*3+2]),s.push(0,0,0)),e[o]=l;for(let u=0;u<3;u++)s[l*3+u]+=i.nor[o*3+u]}let r=n.length/3,a=Array.from({length:r},()=>new Set);for(let o=0;o<i.idx.length;o+=3){let c=e[i.idx[o]],l=e[i.idx[o+1]],u=e[i.idx[o+2]];a[c].add(l).add(u),a[l].add(c).add(u),a[u].add(c).add(l)}for(let o=0;o<r;o++){let c=Math.hypot(s[o*3],s[o*3+1],s[o*3+2])||1;s[o*3]/=c,s[o*3+1]/=c,s[o*3+2]/=c}i.w=e,i.wp=new Float32Array(n),i.wn=new Float32Array(s),i.nb=a.map(o=>[...o])}function Ua(i,t,e,n){let s=new Float32Array(n*3);for(let r=0;r<t.length;r+=3){let a=e[t[r]]*3,o=e[t[r+1]]*3,c=e[t[r+2]]*3,l=i[o]-i[a],u=i[o+1]-i[a+1],d=i[o+2]-i[a+2],p=i[c]-i[a],m=i[c+1]-i[a+1],b=i[c+2]-i[a+2],g=u*b-d*m,f=d*p-l*b,h=l*m-u*p;for(let w of[a,o,c])s[w]+=g,s[w+1]+=f,s[w+2]+=h}for(let r=0;r<n*3;r+=3){let a=Math.hypot(s[r],s[r+1],s[r+2])||1;s[r]/=a,s[r+1]/=a,s[r+2]/=a}return s}var gn=(i,t)=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let n=(t-i[e-1][0])/(i[e][0]-i[e-1][0]);return Ut(i[e-1][1],i[e][1],n)}return i[i.length-1][1]},ul=[[.03,-.031],[.086,-.031],[.4946,-.0066],[.86,.001]];function Gm(i){let t=Yt.parts.koerper,e=t.wp.length/3,n=new Uint8Array(e),s=new Float32Array(t.wp),r=t.wp,a=t.wn;for(let g=0;g<e;g++)n[g]=i.in(r[g*3],r[g*3+1],r[g*3+2])?1:0;let o=i.th;for(let g=0;g<e;g++){if(!n[g])continue;let f=g*3,h=r[f],w=r[f+1],y=r[f+2],x=typeof o=="function"?o(h,w,y):o;s[f]=h+a[f]*x,s[f+1]=w+a[f+1]*x,s[f+2]=y+a[f+2]*x;let v=Math.abs(h);if(i.leg&&w<.86&&v<.2){let T=h<0?-1:1,A=.0695*T,R=gn(ul,w),_=s[f]-A,S=s[f+2]-R,P=Math.hypot(_,S)||1e-4,F=gn(i.leg,w),C=Nt(.87,.8,w),L=Ut(P,Math.max(P,F),C);s[f]=A+_/P*L,s[f+2]=R+S/P*L,T*s[f]<.0015&&(s[f]=T*.0015)}if(i.arm&&v>.1&&w>1.1){let T=s[f+1]-1.247,A=s[f+2]+.0205,R=Math.hypot(T,A)||1e-4,_=gn(i.arm,v),S=Ut(R,Math.max(R,_),Nt(.09,.16,v));s[f+1]=1.247+T/R*S,s[f+2]=-.0205+A/R*S}if(i.torso&&v<.2&&w<1.2){let A=s[f],R=s[f+2]-.008,_=Math.atan2(A,R),S=gn(i.torso,w),P=S/Math.hypot(Math.sin(_),Math.cos(_)*1.22),F=Math.hypot(A,R)||1e-4,C=Ut(F,Math.max(F,P),Nt(1.2,1.12,w));s[f]=A/F*C,s[f+2]=.008+R/F*C}}for(let g=0;g<(i.smooth||0);g++){let f=s.slice();for(let h=0;h<e;h++){if(!n[h]||i.keep&&i.keep(r[h*3],r[h*3+1],r[h*3+2]))continue;let w=t.nb[h],y=0,x=0,v=0,T=0;for(let S of w)n[S]&&(y+=f[S*3],x+=f[S*3+1],v+=f[S*3+2],T++);if(T<3)continue;s[h*3]=Ut(f[h*3],y/T,.55),s[h*3+1]=Ut(f[h*3+1],x/T,.55),s[h*3+2]=Ut(f[h*3+2],v/T,.55);let A=h*3,R=(s[A]-r[A])*a[A]+(s[A+1]-r[A+1])*a[A+1]+(s[A+2]-r[A+2])*a[A+2],_=(typeof o=="function"?o(r[A],r[A+1],r[A+2]):o)*.75;R<_&&(s[A]+=a[A]*(_-R),s[A+1]+=a[A+1]*(_-R),s[A+2]+=a[A+2]*(_-R))}}if(i.hem){for(let g=0;g<e;g++)if(n[g]&&r[g*3+1]<.34){let f=g*3,h=r[f]<0?-1:1,w=.0695*h,y=gn(ul,r[f+1]),x=s[f]-w,v=s[f+2]-y,T=Math.hypot(x,v)||1e-4,A=Ut(gn(i.leg,r[f+1]),T,Nt(.2,.34,r[f+1]));s[f]=w+x/T*A,s[f+2]=y+v/T*A,s[f+1]=r[f+1],h*s[f]<.0015&&(s[f]=h*.0015)}}let c=i.fold??(i.smooth>3?1:i.smooth>2?.55:0);if(c)for(let g=0;g<e;g++){if(!n[g])continue;let f=g*3,h=r[f],w=r[f+1],y=r[f+2],x=Math.abs(h),v=0;if(i.leg&&w<.8){let T=Math.atan2(s[f]-.0695*Math.sign(h),s[f+2]);v=.0075*(i.hem?Nt(.3,.06,w)*.5:Nt(.36,.16,w))*Math.sin(w*95+Math.sin(T*2+(h>0?1:3))*1.7)+.004*Nt(.12,0,Math.abs(w-.5))*Math.sin(w*80+T*2)}else if(i.arm&&x>.14&&w>1.1){let T=Math.atan2(w-1.247,y+.02);v=.0052*Nt(.12,.02,Math.abs(x-.34))*Math.sin(x*110+T*1.6)+.006*Nt(.42,.5,x)*Math.sin(x*130+Math.sin(T*2)*1.5)}else if(i.torso&&w<1.1&&i.smooth>3){let T=Math.atan2(h,y);v=.0045*Nt(1.08,.95,w)*Math.sin(w*85+Math.sin(T*3)*1.6)}v*=c,s[f]+=a[f]*v,s[f+1]+=a[f+1]*v*.3,s[f+2]+=a[f+2]*v}if(i.post)for(let g=0;g<e;g++)n[g]&&i.post(s,g*3,r[g*3],r[g*3+1],r[g*3+2]);let l=[];for(let g=0;g<t.idx.length;g+=3){let f=t.idx[g],h=t.idx[g+1],w=t.idx[g+2];n[t.w[f]]&&n[t.w[h]]&&n[t.w[w]]&&l.push(f,h,w)}let u=Ua(s,l,t.w,e),d=new Map,p=l.map(g=>{let f=d.get(g);return f===void 0&&d.set(g,f=d.size),f}),m=d.size,b={pos:new Float32Array(m*3),nor:new Float32Array(m*3),body:new Float32Array(m*3),uv:new Float32Array(m*2),ji:new Uint8Array(m*4),jw:new Uint8Array(m*4),idx:new Uint16Array(p)};return d.forEach((g,f)=>{let h=t.w[f];for(let w=0;w<3;w++)b.pos[g*3+w]=s[h*3+w],b.nor[g*3+w]=u[h*3+w],b.body[g*3+w]=r[h*3+w];for(let w=0;w<4;w++)b.ji[g*4+w]=t.ji[f*4+w],b.jw[g*4+w]=t.jw[f*4+w]}),b}function $t(i,t,e,n,s,r,a){let o=i.length,c=s.pos.length/3,l=[0,0,1];for(let u=0;u<o;u++){let d=i[u],p=i[Math.max(0,u-1)],m=i[Math.min(o-1,u+1)],b=[m[0]-p[0],m[1]-p[1],m[2]-p[2]],g=Math.hypot(...b)||1;b=b.map(w=>w/g),d[4]&&(l=d[4]);let f=[b[1]*l[2]-b[2]*l[1],b[2]*l[0]-b[0]*l[2],b[0]*l[1]-b[1]*l[0]];g=Math.hypot(...f)||1,f=f.map(w=>w/g);let h=[f[1]*b[2]-f[2]*b[1],f[2]*b[0]-f[0]*b[2],f[0]*b[1]-f[1]*b[0]];for(let w=0;w<t;w++){let y=w/t*Math.PI*2,x=Math.cos(y),v=Math.sin(y)*e;for(let R=0;R<3;R++)s.pos.push(d[R]+(f[R]*x+h[R]*v)*d[3]);let T=[0,1,2].map(R=>f[R]*x*e+h[R]*Math.sin(y)),A=Math.hypot(...T)||1;s.nor.push(T[0]/A,T[1]/A,T[2]/A),s.uv.push(w/t,u/(o-1)),s.body.push(n,1,0),s.ji.push(r,0,0,0),s.jw.push(255,0,0,0),s.sway.push(a?a(u/(o-1)):0)}if(u)for(let w=0;w<t;w++){let y=(w+1)%t,x=c+(u-1)*t;s.idx.push(x+w,x+y,x+t+w,x+y,x+t+y,x+t+w)}}}var ti=()=>({pos:[],nor:[],uv:[],body:[],ji:[],jw:[],sway:[],idx:[]});function mn(i,t,e,n,s,r){let a=i.pos.length/3,o=18,c=12;for(let l=0;l<=c;l++)for(let u=0;u<=o;u++){let d=l/c*Math.PI,p=u/o*Math.PI*2,m=[Math.sin(d)*Math.cos(p),Math.cos(d),Math.sin(d)*Math.sin(p)],b=1+(r?r(m):0);if(i.pos.push(t[0]+m[0]*e[0]*b,t[1]+m[1]*e[1]*b,t[2]+m[2]*e[2]*b),i.nor.push(...m),i.uv.push(u/o,l/c*.6),i.body.push(s,1,0),i.ji.push(n,0,0,0),i.jw.push(255,0,0,0),i.sway.push(0),l<c&&u<o){let g=a+l*(o+1)+u;i.idx.push(g,g+1,g+o+1,g+1,g+o+2,g+o+1)}}}var Wm=[["bob","Bob"],["lang","Lang"],["pferd","Pferdeschwanz"],["tief","Tiefer Zopf"],["zoepfe","Zwei Zöpfe"],["dutt","Dutt"],["halb","Halb offen"],["mbun","Zurück mit Dutt"],["kurz","Kurz"],["strubbel","Strubbelig"],["locken","Locken"],["afro","Afro"],["iro","Iro"],["raspel","Raspelkurz"],["glatze","Glatze"]],Pe=i=>{let t=Math.sin(i*127.1+3.7)*43758.5453;return t-Math.floor(t)},ei=(i,t,e)=>{let n=Math.cos(t),s=1+(e||0);return[Math.sin(i)*n*.094*s,1.452+Math.sin(t)*.103*s,-.032+Math.cos(i)*n*(Math.cos(i)>0?.098:.112)*s]},rl=[[0,1.522],[.75,1.492],[1.1,1.452],[1.3,1.425],[1.5,1.41],[1.62,1.39],[1.85,1.378],[2.5,1.375],[3.15,1.372]];function al(i,t,e){let n=0;for(let s of["koerper","gesicht"]){let r=Yt.parts[s].pos;for(let a=0;a<r.length;a+=3){if(Math.abs(r[a+1]-t)>.014||r[a+1]<1.33)continue;let o=r[a],c=r[a+2]+.032;if(Math.abs(o)>.0885&&r[a+1]<1.45)continue;let l=Math.abs(Math.atan2(o,c)-i);l=Math.min(l,Math.PI*2-l),l<.16&&(n=Math.max(n,Math.hypot(o,c)))}}return n=(n||.08)+(e||0),[Math.sin(i)*n,t,-.032+Math.cos(i)*n]}function Xm(i){let t=Yt.parts.haar,e=i.hs,n=i.hlen??1,s=i.hvol??1,r=ti(),a=Yt.bi.C_Head,o=0,c=(y,x)=>{t.str.forEach(([v,T],A)=>{let R=9,_=0,S=0,P=0,F=0;new Set(t.idx.subarray(v,v+T)).forEach(B=>{R=Math.min(R,t.pos[B*3+1]),t.pos[B*3+1]<1.46&&(_+=t.pos[B*3+2],S+=t.pos[B*3],P++)}),_/=P||1,S/=P||1;let L=R>1.38&&_>.02?"pony":_>.028&&Math.abs(S)>.045?"seite":_>.02?"pony":_>-.02?"ohr":"hinten";if(!y(L,A,S,_,R))return;let D=new Map;for(let B=v;B<v+T;B++){let V=t.idx[B],q=D.get(V);if(q===void 0){q=r.pos.length/3,D.set(V,q);let Z=[t.pos[V*3],t.pos[V*3+1],t.pos[V*3+2]],K=x?x(Z,L,A):Z;r.pos.push(...K),r.nor.push(t.nor[V*3],t.nor[V*3+1],t.nor[V*3+2]);let et=hl((1.55-Z[1])/.25,0,1);r.uv.push(t.uv[V*2]*7.3%1,et),r.body.push(A,1,0),r.ji.push(a,0,0,0),r.jw.push(255,0,0,0),r.sway.push(Nt(1.44,1.28,K[1])*Math.max(1,(1.44-K[1])*6))}r.idx.push(q)}})},l=(y,x)=>{let v=Nt(1.36,1.5,y[1]);return[y[0]*(1+(s-1)*.5),y[1]+(s-1)*.03*v,y[2]+(y[2]+.03)*(s-1)*.35]},u=(y,x,v)=>y[1]<x?[y[0],x-(x-y[1])*v,y[2]]:y,d=i.pony??1,p=(y,x)=>y==="pony"&&d>0,m=(y,x)=>l(x==="pony"?u(y,1.47,d<1?.35+d*.65:d):y),b=(y,x,v,T,A)=>$t(y.map(R=>[...R]),6,A||.5,Math.floor(v*50),r,a,T),g=(y,x,v,T,A,R,_)=>{for(let S=0;S<A;S++){let P=S/A*Math.PI*2+Pe(S+_),F=S?.35+.65*Pe(S*3+_):0,C=v*(.72+.28*Pe(S*7+_)),L=[],U=11;for(let D=0;D<=U;D++){let B=D/U,V=T*F*Math.sin(Math.min(1,B*1.9)*Math.PI/2)*(1-.25*B),q=(R||0)*Math.sin(B*14+S)*.012,Z=[y[0]+x[0]*Math.sin(B*1.7)*.62,y[1]+x[1]*Math.sin(Math.min(1,B*3.2)*Math.PI/2)*.4-C*Math.pow(B,1.35),y[2]+x[2]*Math.sin(Math.min(1,B*1.6)*Math.PI/2)];L.push([Z[0]+Math.cos(P)*V+q,Z[1]+Math.sin(P)*V*.35,Z[2]+Math.sin(P)*V*.8+q,T*.46*Math.pow(Math.sin(Math.PI*Math.min(.995,.13+B*.87)),.75)*(S?.8:1.15)+8e-4])}b(L,0,Pe(S+_),D=>D*D*v*3.2,.55)}},f=(y,x)=>{let v=[];for(let T=0;T<=12;T++){let A=T/12*Math.PI*2;v.push([y[0]+Math.cos(A)*x,y[1]+Math.sin(A)*x*.6,y[2]+Math.sin(A)*x,.006])}return v},h=(y,x,v)=>{for(let T=0;T<x;T++){let A=T/(x-1)*2-1,R=v?Math.sign(A)*Ut(.95,1.75,Math.abs(A)):A*3.1,_=v?ei(R,Ut(.62,.3,Math.abs(A)),.1):al(R,gn(rl,Math.abs(R))-.004+.004*Pe(T),-.007),S=[],P=9,F=Math.atan2(_[0],_[2]+.032),C=y;for(let L=0;L<=P;L++){let U=L/P,D=[Ut(_[0],C[0],U),Ut(_[1],C[1],U),Ut(_[2],C[2],U)],B=[D[0]/.094,(D[1]-1.452)/.103,(D[2]+.032)/(D[2]>-.032?.098:.112)],V=Math.hypot(...B)||1,q=((v?1.1:1.035)+.05*Math.sin(U*Math.PI)*s)/V,Z=L===P?0:1,K=[B[0]/V,B[1]/V,B[2]/V],et=Z*Nt(0,.3,U);S.push([Ut(D[0],D[0]*q,et),Ut(D[1],1.452+(D[1]-1.452)*q,et),Ut(D[2],-.032+(D[2]+.032)*q,et),Ut(.0165,.011,U)*(L===0?.3:1),K])}$t(S,6,.42,T*3+1,r,a,null)}},w=(y,x)=>{if(y[1]>=1.44)return l(y);let T=1+(n-1)*(x==="hinten"?1:x==="ohr"?.8:.55),A=(1.44-y[1])*T,R=1.44-A,_=y[2],S=y[0],P=Nt(1.32,1.2,R);x==="hinten"||x==="ohr"?(_=Ut(_,Math.min(_*.6-.075,-.085-.02*Math.sin(A*5)),P),S=S*(1+P*.35)):(_=Ut(_,Math.max(_,.075),P),S=S*(1+P*.15));let F=(i.welle||0)*.012*Math.sin(A*38+S*50)*Nt(0,.1,A);return l([S+F,R,_+F*.6])};if(e==="bob"||e==="lang"){let x=n*(e==="lang"?2.6:1),v=n;i={...i},c(A=>A!=="pony"||d>0,(A,R)=>{if(R==="pony")return m(A,R);if(A[1]>=1.44)return l(A);let S=R==="hinten"?x:R==="ohr"?1+(x-1)*.85:1+(x-1)*.45,P=(1.44-A[1])*S,F=1.44-P,C=A[2],L=A[0],U=Nt(1.33,1.2,F);R==="hinten"||R==="ohr"?(C=Ut(C,Math.min(C*.5-.07,-.088),U),L*=1+U*.3):(C=Ut(C,Math.max(C,.085),U),L*=1+U*.12);let D=(i.welle||0)*.014*Math.sin(P*36+L*60)*Nt(0,.08,P);return l([L+D,F,C+D*.6])})}else if(e==="kurz"||e==="strubbel"){let y=e==="kurz"?.34:.5;if(c(x=>x!=="pony"||d>0,(x,v,T)=>{let A=v==="pony"?u(x,1.475,.45+d*.4):u(x,1.47,y*n),R=Nt(1.5,1.4,x[1]);if(e==="strubbel"){let _=Pe(T)*6.28;A=[A[0]*(1+.12*R)+Math.cos(_)*.012*R,A[1]+.02*R*Pe(T+9),A[2]+Math.sin(_)*.012*R]}return l(A)}),e==="strubbel")for(let x=0;x<44;x++){let v=x%3,T=(x/44+Pe(x)*.05)*6.2832*3,A=[1.45,1.05,.62][v]+Pe(x+40)*.12,R=(.5+.25*Pe(x+9))*n,_=[];if(!(v===2&&Math.cos(T)>-.1||v===1&&Math.cos(T)>.75)){for(let S=0;S<=7;S++){let P=S/7,F=A-R*P,C=ei(T+(Pe(x+3)-.5)*.7*P,Math.max(F,-.15),.05+.02*(s-1)+(v?.13:.06)*(1+.9*Pe(x+5))*s*P*P),L=[C[0]/.094,(C[1]-1.452)/.103,(C[2]+.032)/.105];C[2]>.04&&C[1]<1.5&&(C[1]=Math.max(C[1],1.497)),_.push([...C,.021*Math.pow(1-P,.7)*(S?1:.5)+5e-4,L])}$t(_,6,.38,x,r,a,S=>S*.3)}}}else if(e==="pferd"){let y=[0,1.533,-.115];o=1,h(y,30),c((x,v)=>x==="pony"&&d>0||x==="seite"&&(i.straehnen??1)>0&&v%3!==1,(x,v)=>v==="pony"?m(x,v):l(u(x,1.44,.55+.55*(i.straehnen??1)))),g(y,[0,.075,-.085],.4*n,.062*s,15,i.welle||0,1),$t(f([y[0],y[1]+.004,y[2]-.012],.017),6,1,99,r,a,null)}else if(e==="tief"){let y=[0,1.375,-.135];o=1,h(y,30),c((x,v)=>x==="pony"&&d>0||x==="seite"&&(i.straehnen??1)>0&&v%3!==1,(x,v)=>v==="pony"?m(x,v):l(u(x,1.44,.55+.55*(i.straehnen??1)))),g(y,[0,-.01,-.03],.34*n,.045*s,12,i.welle||0,4)}else if(e==="zoepfe"){o=1;for(let y of[-1,1]){let x=[y*.09,1.5,-.075];h(x,30),g(x,[y*.085,.03,-.02],.4*n,.045*s,11,i.welle||0,y+5)}c((y,x)=>y==="pony"&&d>0||y==="seite"&&(i.straehnen??1)>0,(y,x)=>x==="pony"?m(y,x):l(u(y,1.44,.55)))}else if(e==="dutt"){let y=[0,1.535,-.105];o=1,h(y,30),mn(r,[0,1.572,-.118],[.045*s,.04*s,.045*s],a,5,x=>.05*Math.sin(x[1]*16+x[0]*6));for(let x=0;x<7;x++){let v=x/7*6.28,T=[];for(let A=0;A<=8;A++){let R=A/8*Math.PI;T.push([Math.cos(v+R*.6)*.046*s*Math.sin(R),1.572-Math.cos(R)*-.041*s,-.118+Math.sin(v+R*.6)*.046*s*Math.sin(R),.0125])}$t(T,5,.5,x+7,r,a,null)}c((x,v)=>x==="pony"&&d>0||x==="seite"&&(i.straehnen??1)>0&&v%3!==1,(x,v)=>v==="pony"?m(x,v):l(u(x,1.44,.55+.5*(i.straehnen??1))))}else if(e==="halb"){let y=[0,1.52,-.12],x=n*2.2;c(v=>v!=="pony"||d>0,(v,T)=>{if(T==="pony")return m(v,T);if(v[1]>=1.44)return l(v);let A=(1.44-v[1])*(T==="hinten"?x:1+(x-1)*.6),R=1.44-A,_=Nt(1.33,1.2,R),S=v[2];return S=T==="hinten"||T==="ohr"?Ut(S,Math.min(S*.5-.07,-.088),_):Ut(S,Math.max(S,.085),_),l([v[0]*(1+_*.25),R,S])}),h([y[0],y[1]+.012,y[2]-.016],14,1),g([0,1.53,-.137],[0,.035,-.035],.2*n,.034*s,8,i.welle||0,3)}else if(e==="mbun"){o=1;let y=[0,1.525,-.128],x=[];for(let v=0;v<26;v++){let T=v/25*2-1,A=T*1.75,R=al(A,gn(rl,Math.abs(A))-.004+.004*Pe(v),-.007),_=[];for(let S=0;S<=9;S++){let P=S/9,F=[Ut(R[0],y[0],P),Ut(R[1],y[1],P),Ut(R[2],y[2],P)],C=Math.hypot(F[0]/.094,(F[1]-1.452)/.103,(F[2]+.032)/(F[2]>-.032?.098:.112))||1,L=(1.06+.075*Math.sin(Math.min(1,P*1.6)*Math.PI*.7)*s)/C,U=S===9?0:Nt(0,.22,P);_.push([Ut(F[0],F[0]*L,U),Ut(F[1],1.452+(F[1]-1.452)*L,U),Ut(F[2],-.032+(F[2]+.032)*L,U),Ut(.0165,.011,P)*(S?1:.3),[F[0],F[1]-1.452,F[2]+.032]])}$t(_,6,.45,v*3+1,r,a,null)}mn(r,[0,1.54,-.146],[.03*s,.03*s,.028*s],a,5,v=>.07*Math.sin(v[1]*14+v[0]*8));for(let v=0;v<5;v++){let T=v*1.3,A=[];for(let R=0;R<=5;R++){let _=R/5;A.push([Math.cos(T)*(.016+.03*_),1.548+Math.sin(T)*(.014+.03*_)+.008*_,-.15-.012*_,.009*(1-_)+6e-4])}$t(A,5,.5,v+9,r,a,null)}if(c(v=>v==="hinten",(v,T,A)=>{let R=v[1]<1.44?[v[0],1.44-(1.44-v[1])*(.55+.45*n),v[2]]:[v[0]*.93,1.44+(v[1]-1.44)*.82,v[2]*.93-.002],_=Nt(1.42,1.33,R[1]);return[R[0]*(1+.06*_)+Math.sin(A*3)*.004*_,R[1],R[2]-.008*_]}),(i.straehnen??1)>0)for(let[v,T,A,R]of[[-.82,.115,.009,1],[-1.12,.13,.012,1],[-1.32,.115,.01,.9],[.6,.1,.008,1],[1,.13,.012,1],[1.28,.125,.012,.95]]){let _=al(v,gn(rl,Math.abs(v))+.004,-.004),S=Math.sign(v),P=[],F=[Math.sin(v),.2,Math.cos(v)];for(let C=0;C<=10;C++){let L=C/10,U=.017*Math.sin(Math.min(1,L*1.5)*Math.PI*.62)*s;P.push([_[0]+S*U*(.35+.5*Math.abs(v))+S*.004*Math.sin(L*5+v*9),_[1]+.02*Math.sin(Math.min(1,L*3)*Math.PI)*s-T*n*1.35*Math.pow(L,1.25),_[2]+F[2]*U*1.3+.006*Math.sin(L*4+v)-.012*L*Math.abs(v),A*R*Math.pow(Math.sin(Math.PI*Math.min(.985,.16+L*.84)),.7)+6e-4,F])}$t(P,6,.4,Math.round(v*20)+40,r,a,C=>C*C*1.2)}}else if(e==="locken"||e==="afro"){let y=e==="afro";o=1;let x=y?230:150;for(let v=0;v<x;v++){let T=1-(v+.5)/x*(y?1.45:1.62),A=v*2.39996,R=Math.asin(hl(T,-1,1)),_=ei(A,R,y?.16*s:.05);if(_[2]>.045&&_[1]<1.5||_[2]>.02&&_[1]<1.44&&Math.abs(_[0])<.085)continue;let S=(y?.026:.021)*(.8+.5*Pe(v))*Math.sqrt(s);if(y)qm(r,_,S*1.1,a,v);else{let P=[_[0]/.094,(_[1]-1.452)/.103,(_[2]+.032)/.11],F=[],C=(.05+.09*Math.max(0,.6-R))*n;for(let L=0;L<=14;L++){let U=L/14,D=U*Math.PI*(4+n*2)+v;F.push([_[0]+P[0]*.018*s+Math.cos(D)*S*.62,_[1]+P[1]*.014-C*U,_[2]+P[2]*.018*s+Math.sin(D)*S*.62,.0092*(1-.5*U)*(L?1:.5)])}$t(F,5,.75,v,r,a,L=>L*.4)}}!y&&d>0&&c(v=>v==="pony",m)}else if(e==="iro"){o=.3;for(let y=0;y<34;y++){let x=y/33,v=Ut(.75,2.75,x),T=[Pe(y)*.034-.017,1.452+Math.sin(v)*.104,-.032+Math.cos(v)*.108],A=.085*n*Math.sin(Math.PI*(.18+x*.72)),R=[(Pe(y+3)-.5)*.55,Math.sin(v),Math.cos(v)],_=[];for(let S=0;S<=5;S++){let P=S/5;_.push([T[0]+R[0]*A*P,T[1]+R[1]*A*P,T[2]+R[2]*A*P-.02*P*P,.017*(1-P*.9)*(S?1:.8),[1,0,0]])}$t(_,5,.6,y,r,a,null)}}return{g:ni(r),cap:o,scalp:e==="glatze"?1:0}}function qm(i,t,e,n,s){let r=i.pos.length/3,a=7,o=5;for(let c=0;c<=o;c++)for(let l=0;l<=a;l++){let u=c/o*Math.PI,d=l/a*6.2832,p=[Math.sin(u)*Math.cos(d),Math.cos(u),Math.sin(u)*Math.sin(d)];if(i.pos.push(t[0]+p[0]*e,t[1]+p[1]*e,t[2]+p[2]*e),i.nor.push(...p),i.uv.push(Pe(s+l),.3),i.body.push(s,1,0),i.ji.push(n,0,0,0),i.jw.push(255,0,0,0),i.sway.push(0),c<o&&l<a){let m=r+c*(a+1)+l;i.idx.push(m,m+1,m+a+1,m+1,m+a+2,m+a+1)}}}function Ym(i){let t=i.pos,e=i.nor,n=i.idx;for(let s=0;s<n.length;s+=3){let r=n[s]*3,a=n[s+1]*3,o=n[s+2]*3,c=t[a]-t[r],l=t[a+1]-t[r+1],u=t[a+2]-t[r+2],d=t[o]-t[r],p=t[o+1]-t[r+1],m=t[o+2]-t[r+2];if((l*m-u*p)*(e[r]+e[a]+e[o])+(u*d-c*m)*(e[r+1]+e[a+1]+e[o+1])+(c*p-l*d)*(e[r+2]+e[a+2]+e[o+2])<0){let b=n[s+1];n[s+1]=n[s+2],n[s+2]=b}}return i}var ni=i=>Ym(i)&&{pos:new Float32Array(i.pos),nor:new Float32Array(i.nor),uv:new Float32Array(i.uv),body:new Float32Array(i.body),ji:new Uint8Array(i.ji),jw:new Uint8Array(i.jw),sway:new Float32Array(i.sway),idx:i.pos.length/3>65535?new Uint32Array(i.idx):new Uint16Array(i.idx)};function rh(i){let t=new rn,e=i.pos.length/3;return t.setAttribute("position",new me(i.pos,3)),t.setAttribute("normal",new me(i.nor,3)),t.setAttribute("uv",new me(i.uv||new Float32Array(e*2),2)),t.setAttribute("body",new me(i.body||i.pos.slice(),3)),t.setAttribute("ji",new me(i.ji,4)),t.setAttribute("jw",new me(i.jw,4,!0)),i.sway&&t.setAttribute("sway",new me(i.sway,1)),t.setIndex(new me(i.idx,1)),t}function Zm(i,t,e,n,s,r,a){let o=ti(),c=72,l=9,u=Yt.bi.C_Hips,d=Yt.bi.L_UpperLeg,p=Yt.bi.R_UpperLeg,m=Yt.bi.L_LowerLeg,b=Yt.bi.R_LowerLeg;for(let w=0;w<=l;w++)for(let y=0;y<=c;y++){let x=w/l,v=a?Ut(a,Math.PI*2-a,y/c):y/c*Math.PI*2,T=Ut(i,t,x),A=1+(s?r*x*Math.cos(v*s):0),R=Ut(e,n,Math.pow(x,.8))*A,_=Math.sin(v)*R,S=Math.cos(v)*R*.9+.004;o.pos.push(_,T,S),o.nor.push(0,0,0),o.uv.push(y/c,x),o.body.push(_,T,S);let P=Nt(-.05,.05,_),F=Nt(.9,.7,T)*.72,C=Nt(.52,.35,T)*.7,L=[1-F,F*(1-C)*P,F*(1-C)*(1-P),F*C].map(U=>Math.round(U*255));if(L[0]+=255-L[0]-L[1]-L[2]-L[3],o.ji.push(u,d,p,_>0?m:b),o.jw.push(...L),o.sway.push(x*x*.35),w<l&&y<c){let U=w*(c+1)+y;o.idx.push(U,U+c+1,U+1,U+1,U+c+1,U+c+2)}}let g=ni(o),f=new Uint16Array(g.pos.length/3).map((w,y)=>!a&&y%(c+1)===c?y-c:y),h=Ua(g.pos,g.idx,f,g.pos.length/3);for(let w=0;w<f.length;w++)for(let y=0;y<3;y++)g.nor[w*3+y]=h[f[w]*3+y];return g}var Ae=(i,t)=>t>.7&&t<1.335&&Math.abs(i)<.6,En=(i,t)=>t<1.02&&Math.abs(i)<.3,Pa=i=>(t,e)=>e<i&&Math.abs(t)<.3,Ki=[[.75,.142],[.9,.131],[1,.112],[1.1,.104]],Jm=[[.75,.158],[.86,.156],[.93,.142],[1,.134],[1.1,.121]],La=[[.75,.165],[.88,.162],[.95,.158],[1,.152],[1.1,.137]],ol=[[.1,.05],[.2,.049],[.3,.047]],$m=[[.1,.055],[.25,.053],[.45,.047],[.52,.044],[.55,.031]],ll=[[.1,.064],[.2,.064],[.4,.061],[.48,.06],[.525,.052],[.548,.033]],fl={tee:{s:"top",cut:[1,[.86,.215,1.262,.062],[0,0,1.285,0]],sh:{in:Ae,th:.0065,torso:Ki,arm:ol,smooth:3},rib:.004},crop:{s:"top",cut:[1,[1.005,.205,1.262,.064],[0,0,1.285,0]],sh:{in:Ae,th:.0065,torso:Ki,arm:ol,smooth:3},rib:.004},vtee:{s:"top",cut:[1,[.86,.2,1.205,.058],[1,0,1.28,0]],sh:{in:Ae,th:.006,torso:Ki,arm:ol,smooth:3},rib:.005},tank:{s:"top",cut:[1,[.88,.092,1.205,.06],[0,0,1.2,.014]],sh:{in:Ae,th:.0045,torso:Ki,smooth:2},rib:.003},sport:{s:"top",cut:[1,[1.03,.092,1.215,.058],[0,0,1.19,.019]],sh:{in:Ae,th:.004,smooth:1},rib:.01},lang:{s:"top",cut:[1,[.86,.548,1.27,.056],[0,0,1.288,0]],sh:{in:Ae,th:.0055,torso:Ki,arm:[[.1,.046],[.4,.04],[.55,.028]],smooth:3},rib:.006},rolli:{s:"top",cut:[1,[.86,.55,1.34,.3],[0,0,1.34,0]],sh:{in:Ae,th:.0065,torso:Ki,arm:[[.1,.05],[.4,.045],[.55,.03]],smooth:2},rib:.012,d:13},hemd:{s:"top",cut:[1,[.85,.55,1.235,.048],[1,0,1.292,0]],sh:{in:Ae,th:.008,torso:Jm,arm:$m,smooth:4},rib:.006,d:6,x:"kragen"},pulli:{s:"top",cut:[1,[.85,.553,1.272,.055],[0,0,1.288,0]],sh:{in:Ae,th:.011,torso:La,arm:ll,smooth:5},rib:.02,d:14},hoodie:{s:"top",cut:[1,[.845,.553,1.278,.052],[0,0,1.29,0]],sh:{in:Ae,th:.012,torso:La,arm:ll,smooth:5},rib:.02,d:5,x:"kapuze"},kleid:{s:"top",cut:[1,[.955,.092,1.21,.06],[0,0,1.215,.017]],sh:{in:Ae,th:.005,torso:[[.9,.13],[.97,.112],[1.03,.1],[1.1,.098]],smooth:3},rib:0,sk:[.985,.56,.113,.2,0,0]},ruesche:{s:"top",cut:[1,[.955,.2,1.235,.062],[0,0,1.26,0]],sh:{in:Ae,th:.006,torso:[[.9,.13],[.97,.112],[1.03,.1],[1.1,.098]],arm:[[.1,.06],[.17,.066],[.2,.045]],smooth:3},rib:0,sk:[.985,.52,.113,.235,14,.07]},bomber:{s:"over",cut:[1,[.925,.553,1.262,.05],[0,.036,1.3,0]],sh:{in:Ae,th:.018,torso:[[.9,.13],[.95,.152],[1,.158],[1.1,.146]],arm:[[.1,.071],[.2,.072],[.4,.071],[.48,.07],[.527,.06],[.55,.036]],smooth:6},rib:.022,d:4,x:"stand"},jacke:{s:"over",cut:[1,[.89,.556,1.25,.06],[1,.045,1.292,0]],sh:{in:Ae,th:.015,torso:[[.86,.145],[1,.14],[1.1,.132]],arm:[[.1,.062],[.4,.056],[.55,.043]],smooth:5},rib:.004,d:4,x:"kragen"},jeansj:{s:"over",cut:[1,[.915,.556,1.25,.06],[1,.04,1.292,0]],sh:{in:Ae,th:.015,torso:[[.9,.14],[1,.144],[1.1,.134]],arm:[[.1,.062],[.4,.056],[.55,.042]],smooth:5},rib:.014,d:6,x:"kragen"},zipper:{s:"over",cut:[1,[.84,.553,1.262,.056],[0,.036,1.29,0]],sh:{in:Ae,th:.016,torso:La,arm:ll,smooth:5},rib:.02,d:5,x:"kapuze"},mantel:{s:"over",sk:[.93,.5,.152,.2,0,0,.3],cut:[1,[.9,.556,1.235,.062],[1,.03,1.292,0]],sh:{in:Ae,th:.02,torso:[[.5,.19],[.8,.172],[1,.146],[1.1,.138]],arm:[[.1,.068],[.4,.064],[.55,.052]],smooth:7},rib:.003,x:"kragen",coat:1},bademantel:{s:"over",sk:[.95,.46,.128,.19,0,0,.1],cut:[1,[.93,.54,1.17,.07],[1,.012,1.285,0]],sh:{in:Ae,th:.019,torso:[[.5,.185],[.8,.165],[.95,.12],[1.1,.138]],arm:[[.1,.07],[.4,.075],[.55,.075]],smooth:6},rib:.016,coat:1},weste:{s:"over",cut:[1,[.89,.13,1.24,.062],[1,.045,1.29,0]],sh:{in:Ae,th:.018,torso:La,arm:[[.1,.066],[.14,.066]],smooth:5},rib:.005,d:4},jeans:{s:"bot",cut:[2,[.945,.075]],sh:{in:En,th:.006,leg:[[.08,.064],[.2,.061],[.3,.059],[.5,.06],[.75,.074]],smooth:3},rib:0,d:1},weit:{s:"bot",cut:[2,[.95,.045]],sh:{in:En,th:.008,leg:[[.04,.094],[.3,.088],[.6,.08],[.78,.08]],smooth:4,hem:1},rib:0,d:16,wide:1},cargo:{s:"bot",cut:[2,[.955,.098]],sh:{in:En,th:.009,leg:[[.09,.066],[.125,.066],[.17,.079],[.24,.082],[.55,.081],[.78,.082]],smooth:4},rib:.012,d:2,wide:1},jogger:{s:"bot",cut:[2,[.95,.095]],sh:{in:En,th:.008,leg:[[.09,.059],[.125,.059],[.19,.066],[.3,.069],[.6,.072],[.78,.078]],smooth:4},rib:.016,d:3,wide:1},shorts:{s:"bot",cut:[2,[.945,.655]],sh:{in:En,th:.009,leg:[[.6,.094],[.78,.082]],smooth:3},rib:.004,d:1},leggings:{s:"bot",slim:1,cut:[2,[.955,.095]],sh:{in:En,th:.0028,smooth:1},rib:.004},radler:{s:"bot",cut:[2,[.955,.56]],sh:{in:En,th:.0028,smooth:1},rib:.006},rock:{s:"bot",cut:[2,[.95,.915]],sh:{in:En,th:.007,smooth:2},rib:.03,sk:[.93,.63,.112,.2,0,0]},falten:{s:"bot",cut:[2,[.95,.915]],sh:{in:En,th:.007,smooth:2},rib:.03,sk:[.93,.66,.112,.2,22,.075]},langrock:{s:"bot",cut:[2,[.95,.915]],sh:{in:En,th:.007,smooth:2},rib:.03,sk:[.93,.2,.112,.24,10,.06]},socken:{s:"sock",cut:[3,[.17]],sh:{in:Pa(.25),th:.0022,smooth:2},rib:.014},knie:{s:"sock",cut:[3,[.46]],sh:{in:Pa(.55),th:.0022,smooth:1},rib:.012},over:{s:"sock",cut:[3,[.66]],sh:{in:Pa(.75),th:.0022,smooth:1},rib:.012},stulpen:{s:"sock",cut:[2,[.42,.06]],sh:{in:Pa(.5),th:.006,leg:[[.05,.062],[.12,.06],[.3,.06],[.42,.056]],smooth:3},rib:.016,d:14},sneaker:{s:"shoes",cut:[3,[.148]],shoe:{h:.155,sole:.02,w:.043,sh:.041,top:.074,toe:.043},d:7},flach:{s:"shoes",cut:[3,[.07]],shoe:{h:.082,sole:.019,w:.043,sh:.036,top:.07,toe:.041},d:8},loafer:{s:"shoes",cut:[3,[.055]],shoe:{h:.068,sole:.014,w:.041,sh:.036,top:.05,toe:.036,heel:.008},d:15},boots:{s:"shoes",cut:[3,[.215]],shoe:{h:.23,sole:.03,w:.046,sh:.045,top:.084,toe:.052,heel:.006},d:9},stiefel:{s:"shoes",cut:[3,[.4]],shoe:{h:.42,sole:.02,w:.042,sh:.046,top:.078,toe:.043,heel:.014,sh2:.058},d:12},sandalen:{s:"shoes",cut:[3,[0]],shoe:{sandal:1,sole:.015,w:.043,h:.06,sh:.036,top:.06,toe:.036},d:10},puschen:{s:"shoes",cut:[3,[.062]],shoe:{h:.075,sole:.012,w:.05,sh:.042,top:.075,toe:.056},d:11}},Km=[[-1,0],[-.97,.42],[-.88,.68],[-.6,.8],[-.2,.8],[.2,.93],[.45,1],[.68,.95],[.86,.72],[.96,.42],[1,0]];function jm(i){let t=ti(),e=-.0785,n=.1165,s=(e+n)/2,r=(n-e)/2;for(let a of[-1,1]){let o=.0698*a,c=Yt.bi[(a>0?"L_":"R_")+"Foot"],l=Yt.bi[(a>0?"L_":"R_")+"ToeBase"],u=Yt.bi[(a>0?"L_":"R_")+"LowerLeg"],d=(C,L)=>{let U=Nt(.045,.075,L)*(1-Nt(.08,.1,C)),D=Nt(.07,.125,C);return[c,l,u,0,Math.round((1-U-D*(1-U))*255),Math.round(U*255),Math.round(D*(1-U)*255),0]},p=(C,L,U,D,B,V,q,Z)=>{t.pos.push(o+C*a,L,U),t.nor.push(D[0]*a,D[1],D[2]),t.uv.push(B,0),t.body.push(V,q,Z);let K=d(L,U);return K[4]+=255-K[4]-K[5]-K[6],t.ji.push(...K.slice(0,4)),t.jw.push(...K.slice(4)),t.sway.push(0),t.pos.length/3-1},m=(C,L,U,D)=>{a>0?t.idx.push(C,L,U,L,D,U):t.idx.push(C,U,L,L,U,D)},b=[-1,-.985,-.94,-.85,-.7,-.5,-.25,0,.2,.35,.5,.62,.74,.85,.93,.98,1],g=C=>Math.abs(C)===1?0:gn(Km,C)*i.w,f=C=>.004*Math.sin((C+1)*1.6),h=C=>Math.max(0,C-.6)*.022,w=C=>(i.heel||0)*Nt(-.1,-.45,C),y=1.06,x=[];for(let C of b){let L=g(C)*(y+.0012/i.w),U=s+C*r*1.02,D=h(C),B=i.sole+D+w(C)*.8,V=f(C),q=D*.9;x.push([p(V,q,U,[0,-1,0],0,0,0,C),p(V+L*.94,q,U,[.6,-.7,C*.4],0,1,0,C),p(V+L,q+.004,U,[1,0,C],0,1,.2,C),p(V+L,B,U,[1,.1,C],0,1,1,C),p(V+L*.9,B+.001,U,[0,1,0],0,.8,1,C),p(V,B+.001,U,[0,1,0],0,0,1,C),p(V-L*.9,B+.001,U,[0,1,0],0,-.8,1,C),p(V-L,B,U,[-1,.1,C],0,-1,1,C),p(V-L,q+.004,U,[-1,0,C],0,-1,.2,C),p(V-L*.94,q,U,[-.6,-.7,C*.4],0,-1,0,C),p(V,q,U,[0,-1,0],0,0,0,C)])}for(let C=1;C<x.length;C++)for(let L=0;L<x[0].length-1;L++)m(x[C-1][L],x[C][L],x[C-1][L+1],x[C][L+1]);if(i.sandal){for(let[U,D,B]of[[.42,.042,.075],[.05,.062,.055]]){let V=[];for(let q of[-1,1]){let Z=[];for(let K=0;K<=10;K++){let et=K/10*Math.PI,_t=g(U)*1.03,Tt=s+(U+q*B)*r;Z.push(p(f(U)+Math.cos(et)*_t,i.sole+Math.pow(Math.sin(et),.75)*D,Tt,[Math.cos(et),Math.sin(et),0],1,Math.cos(et),Math.sin(et),U))}V.push(Z)}for(let q=0;q<10;q++)m(V[0][q],V[1][q],V[0][q+1],V[1][q+1])}let C=[],L=[];for(let U=0;U<=16;U++){let D=U/16*Math.PI*2,B=Math.sin(D)*.033,V=-.034+Math.cos(D)*.037;C.push(p(B,.079+Math.cos(D)*.006,V,[Math.sin(D),0,Math.cos(D)],1,Math.sin(D),0,0)),L.push(p(B,.089+Math.cos(D)*.006,V,[Math.sin(D),0,Math.cos(D)],1,Math.sin(D),1,0))}for(let U=0;U<16;U++)m(C[U],C[U+1],L[U],L[U+1]);continue}let v=C=>C<.05?i.top:C<.62?Ut(i.top,i.toe,Nt(.05,.62,C)):i.toe*Math.sqrt(Math.max(.02,1-Math.pow((C-.62)/.4,2.4))),T=14,A=[];for(let C of b){let L=g(C)*(1+8e-4/i.w),U=s+C*r,D=f(C),B=i.sole+h(C)+w(C)*.8-.002,V=Math.max(.004,v(C)*(C<-.9?.92:1)-i.sole+w(C)*.4),q=[];for(let Z=0;Z<=T;Z++){let K=Z/T*Math.PI,et=Math.cos(K),_t=Math.sin(K),Tt=Math.sign(et)*Math.pow(Math.abs(et),.72)*(1-.22*_t*_t*(C<.45?1:.5)),Ft=Math.pow(_t,.62);q.push(p(D+Tt*L,B+Ft*V,U+(C>.9,0),[et,_t*.9+.1,C>.6?(C-.6)*1.6:C<-.8?-1.2:0],1,Tt,Ft,C))}A.push(q)}for(let C=1;C<A.length;C++)for(let L=0;L<T;L++)m(A[C-1][L],A[C][L],A[C-1][L+1],A[C][L+1]);let R=i.top*.55,_=i.h,S=i.h>.3?9:6,P=20,F=[];for(let C=0;C<=S;C++){let L=C/S,U=Ut(R,_,L),D=Nt(.12,.05,U),B=Ut(i.sh,i.sh2||i.sh*.99,Nt(.15,.4,U))*(1-.03*Math.sin(L*Math.PI)),V=Ut(gn(ul,U),-.018,D*.6),q=Ut(i.sh*1.02,i.sh*1.25,D),Z=Ut(i.sh*1.02,i.sh*1.05,D),K=[];for(let et=0;et<=P;et++){let _t=et/P*Math.PI*2,Tt=Math.cos(_t),Ft=Math.sin(_t);K.push(p(Ft*B+f(-.3),U+(Tt>0?.008*L*Tt:-.004*L*Tt),V+Tt*(Tt>0?q:Z),[Ft,0,Tt],2,Ft,L,Tt))}F.push(K)}for(let C=1;C<=S;C++)for(let L=0;L<P;L++)m(F[C-1][L],F[C-1][L+1],F[C][L],F[C][L+1])}return ni(t)}var Qn=(i,t,e)=>new Be({vertexShader:Jc,fragmentShader:"precision highp float;"+Kc+$c+(e&&e.pat?jc:"")+i,uniforms:t,side:(e&&e.side)??en,defines:e&&e.def||{}}),Da=i=>new zt(i[0]||0,i[1]||0,i[2]||0,i[3]||0),cl={},Qm=["","stern","herz","blitz","pfote","smiley","mond","wusel","flamme","kirsche","note"];function ah(i,t){let e=i+t;if(cl[e])return cl[e];let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");s.translate(128,128),s.fillStyle=s.strokeStyle=t,s.lineCap=s.lineJoin="round";let r=o=>{s.beginPath(),o.forEach((c,l)=>l?s.lineTo(...c):s.moveTo(...c)),s.closePath(),s.fill()};i==="stern"&&r(Array.from({length:10},(o,c)=>{let l=c%2?42:100,u=c*Math.PI/5-Math.PI/2;return[Math.cos(u)*l,Math.sin(u)*l]})),i==="herz"&&(s.beginPath(),s.moveTo(0,90),s.bezierCurveTo(-130,0,-90,-100,0,-40),s.bezierCurveTo(90,-100,130,0,0,90),s.fill()),i==="blitz"&&r([[20,-110],[-60,15],[-5,15],[-25,110],[65,-25],[8,-25]]),i==="pfote"&&(s.beginPath(),s.ellipse(0,40,52,42,0,0,7),s.fill(),[[-68,-8,-.4],[-26,-58,-.1],[26,-58,.1],[68,-8,.4]].forEach(([o,c,l])=>{s.beginPath(),s.ellipse(o,c,19,27,l,0,7),s.fill()})),i==="smiley"&&(s.beginPath(),s.arc(0,0,95,0,7),s.fill(),s.globalCompositeOperation="destination-out",s.beginPath(),s.arc(-33,-22,12,0,7),s.arc(33,-22,12,0,7),s.fill(),s.lineWidth=13,s.beginPath(),s.arc(0,8,52,.3,Math.PI-.3),s.stroke()),i==="mond"&&(s.beginPath(),s.arc(0,0,92,0,7),s.fill(),s.globalCompositeOperation="destination-out",s.beginPath(),s.arc(42,-24,78,0,7),s.fill()),i==="wusel"&&(s.font="900 64px system-ui,sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("fluselo",0,4)),i==="flamme"&&(s.beginPath(),s.moveTo(0,-110),s.bezierCurveTo(20,-50,80,-20,70,45),s.bezierCurveTo(62,95,20,105,0,105),s.bezierCurveTo(-45,105,-80,70,-65,20),s.bezierCurveTo(-55,-10,-35,-10,-30,-40),s.bezierCurveTo(-10,-30,-5,-70,0,-110),s.fill()),i==="kirsche"&&(s.lineWidth=9,s.beginPath(),s.moveTo(-42,45),s.quadraticCurveTo(-20,-40,30,-95),s.quadraticCurveTo(40,-30,48,55),s.stroke(),s.beginPath(),s.arc(-46,58,40,0,7),s.fill(),s.beginPath(),s.arc(48,66,40,0,7),s.fill()),i==="note"&&(s.lineWidth=15,s.beginPath(),s.moveTo(-30,60),s.lineTo(-30,-75),s.lineTo(62,-95),s.lineTo(62,38),s.stroke(),s.beginPath(),s.ellipse(-54,64,32,24,-.3,0,7),s.fill(),s.beginPath(),s.ellipse(38,42,32,24,-.3,0,7),s.fill());let a=new xs(n);return a.flipY=!1,a.colorSpace=an,cl[e]=a}var Si=new fe,t0=new un,e0=new nn,oh=new G,Qx=new G(1,1,1),Na=class{constructor(){this.scene=new gs,this.root=new yn,this.scene.add(this.root),this.nB=Yt.bones.length,this.bd=new Float32Array(this.nB*16),this.bt=new Wi(this.bd,4,this.nB,He,Ke),this.bt.needsUpdate=!0,this.W=Yt.bones.map(()=>new fe),this.sw=new G,this.swV=new G,this.lastH=null,this.U={uB:{value:this.bt},uL:{value:new G(.38,.62,.68).normalize()},uSway:{value:this.sw},uGlow:{value:new G}},this.pose={},this.cur={},this.hip=[0,0,0],this.face={},this.fw={},this.look=[0,0],this.lk=[0,0],this.t=0,this.act="idle",this.actT=0,this.meshes=[],this.blinkT=2,this.px=1}uni(t){return Object.assign({uOut:{value:0}},this.U,t)}add(t,e,n,s){let r=t.isBufferGeometry?t:rh(t),a=new Oe(r,e);if(a.frustumCulled=!1,a.userData.k=s,this.root.add(a),this.meshes.push(a),n){let o=this.uni({uC:{value:n.c},uK:{value:n.k||0},uA:{value:n.a||new zt},uBb:{value:n.b||new zt},uM:{value:n.k?1:0},uHl:{value:n.hl||0},uCk:e.uniforms.uCk,uCa:e.uniforms.uCa,uCb:e.uniforms.uCb});o.uOut={value:.002};let c=new Oe(r,Qn(nh,o,{side:Re,def:e.defines&&e.defines.SWAY?{SWAY:1}:{}}));c.frustumCulled=!1,c.userData.line=n.w||1,this.root.add(c),this.meshes.push(c)}return a}set(t){this.L=t;let e=this.meshes;this.meshes=[],e.forEach(h=>{this.root.remove(h),h.userData.keep||h.geometry.dispose(),h.material.dispose()});let n=il(t.b||{});this.S=n;let s=t.f||{},r=t.w||{},a=["sock","bot","top","over","shoes"].map(h=>r[h]&&fl[r[h].id]?Object.assign({slot:h,o:r[h]},fl[r[h].id]):null).filter(Boolean),o=t.steck&&a.find(h=>h.slot==="top")&&a.find(h=>h.slot==="bot"),c=["sock","bot","top","over","shoes"];o&&(c=["sock","top","bot","over","shoes"]),a.sort((h,w)=>c.indexOf(h.slot)-c.indexOf(w.slot));let l=(h,w)=>{let y=[0,0,0,0],x=[new zt,new zt,new zt,new zt],v=[new zt,new zt,new zt,new zt],T=0;return a.slice(h).reverse().forEach(A=>{T<4&&!(A.shoe&&(A.shoe.sandal||w&&w.slot==="bot"&&!w.slim&&(w.wide||A.shoe.h<.2)&&!A.shoe.sh2))&&(y[T]=A.cut[0],x[T]=Da(A.cut[1]),v[T]=Da(A.cut[2]||[]),T++)}),{uCk:{value:y},uCa:{value:x},uCb:{value:v}}},u=ye(s.hair),d=ye(s.skin),p=(h,w)=>h.clone().multiplyScalar(w??.32),m=Xm(s),b=d.clone().multiply(new G(.45,.27,.27));this.add({...Yt.parts.koerper,body:Yt.parts.koerper.pos.slice(),pos:Yt.parts.koerper.pos,nor:Yt.parts.koerper.nor},Qn(Qc,this.uni({uC:{value:d},uHair:{value:u},uU:{value:ye(s.under||"#3a3550")},uNail:{value:ye(s.nail||s.skin)},uScalp:{value:m.scalp},...l(0)})),{c:b,hl:1-m.scalp});let g={uT:{value:Yt.tex},uC:{value:d},uHair:{value:u},uBrow:{value:ye(s.brow||s.hair)},uEye:{value:ye(s.eye)},uEye2:{value:ye(s.eye2||s.eye)},uLip:{value:ye(s.lip||"#d9727f")},uMk:{value:new zt(s.lipA??.35,s.shadA??0,0,0)},uMkC:{value:ye(s.mk||"#8B66F5")},uScalp:{value:m.scalp},uFr:{value:s.fr?1:0},uBlush:{value:s.blush??.4},uBeard:{value:s.beard||0},uLash:{value:s.lashC?1:0},uLen:{value:s.lash??1},uMark:{value:s.mark||0},uIris:{value:s.iris||0}};this.fgeo=[];for(let h of["gesicht","mund","iris","glanz"]){let w=Yt.parts[h],y=rh({...w,pos:w.pos.slice(),body:w.pos.slice()});this.shape(y,w,t.b||{});let x={uCk:{value:[0,0,0,0]},uCa:{value:[0,1,2,3].map(()=>new zt)},uCb:{value:[0,1,2,3].map(()=>new zt)}},v=this.add(y,Qn(th,this.uni({...g,...x}),{side:h==="gesicht"||h==="glanz"?Ie:en}),h==="gesicht"?{c:b,w:.9,hl:1-m.scalp}:null);h==="glanz"&&(v.renderOrder=3),this.fgeo.push([y,w,y.attributes.position.array.slice()])}this.fkey="";let f={uCk:{value:[0,0,0,0]},uCa:{value:[0,1,2,3].map(()=>new zt)},uCb:{value:[0,1,2,3].map(()=>new zt)}};m.g.idx.length&&this.add(m.g,Qn(eh,this.uni({uHair:{value:u},uTip:{value:ye(s.tip||s.hair)},uStr:{value:ye(s.str||s.hair)},uHp:{value:new zt(s.tipP??.45,s.tip?1:0,s.str?1:0,s.gloss??1)},...f}),{side:Ie,def:{SWAY:1}}),{c:p(u,.3),w:.9}),a.forEach((h,w)=>{let y=h.o,x=ye(y.c),v=ye(y.c2||"#ffffff"),T=ye(y.tr||y.c),A=ye(y.li||y.c),R=h.cut.slice(),_=Da(R[1]),S=Da(R[2]||[]);y.zu&&h.slot==="over"&&(S.y=0);let P=this.uni({uK:{value:R[0]},uA:{value:_},uBb:{value:S},uC1:{value:x},uC2:{value:v},uC3:{value:y.li?A:x.clone().multiplyScalar(.62)},uTr:{value:T},uP:{value:y.p||0},uPs:{value:y.ps||1},uD:{value:h.d||0},uRib:{value:h.rib||0},uDec:{value:ah(y.dec||"stern",y.dc||"#ffffff")},uDecOn:{value:y.dec?1:0},uNeon:{value:y.neon?1:0},...h.shoe?f:l(w+1,h)});if(h.shoe){this.add(jm(h.shoe),Qn(Us,P,{side:Ie,pat:1,def:{SHOE:1}}),{c:p(x,.34)});return}this.add(Gm(h.sh),Qn(Us,P,{side:Ie,pat:1,def:{CUTTED:1}}),{c:p(x,.34),k:R[0],a:_,b:S});let F=(C,L,U)=>{let D={...P,uC1:{value:U||x}};U&&(D.uP={value:0}),this.add(C,Qn(Us,D,{side:Ie,pat:1,def:L?{SWAY:1}:{}}),{c:p(U||x,.34)})};if(h.sk&&F(Zm(...h.sk),1),h.x==="kapuze"){let C=ti(),L=Yt.bi.C_UpperChest,U=h.slot==="over"?1.1:1;for(let[B,V,q,Z]of[[.062,1.287,-.05,.024],[.05,1.272,-.072,.028],[.034,1.25,-.088,.026]]){let K=[];for(let et=0;et<=16;et++){let _t=Ut(-2.45,2.45,et/16),Tt=Math.cos(_t);K.push([Math.sin(_t)*B*1.12*U,V-.012*Math.max(0,-Tt)-(Tt<-.2?(-Tt-.2)*.022:0),q-Tt*B*1*U,Z*(.42+.58*Nt(-1.05,.2,Tt))])}$t(K,8,.75,0,C,L,null)}F(ni(C));let D=ti();for(let B of[-1,1])$t([[B*.03,1.262,.028,.0024],[B*.033,1.235,.058,.0024],[B*.034,1.2,.082,.0024],[B*.034,1.165,.12,.003]],5,1,0,D,L,V=>V*.2);F(ni(D),0,T)}if(h.x==="stand"){let C=ti(),L=20,U=Yt.bi.C_UpperChest,D=[];for(let q=0;q<=L;q++){let Z=Ut(-2.72,2.72,q/L)+Math.PI,K=Math.cos(Z),et=(1-K)/2,_t=[];[[.047,1.297,0],[.0455,1.312,1],[.0505,1.318,1],[.057,1.31,1],[.064,1.286,0]].forEach(([Tt,Ft,J])=>{C.pos.push(Math.sin(Z)*Tt*1.05,Ft-.034*(1-et),-.028+K*Tt*1.08+(1-et)*.012),C.nor.push(Math.sin(Z),J,K),C.uv.push(0,0),C.body.push(Math.sin(Z)*.1,1.32,K*.1),C.ji.push(U,0,0,0),C.jw.push(255,0,0,0),C.sway.push(0),_t.push(C.pos.length/3-1)}),D.push(_t)}for(let q=1;q<=L;q++)for(let Z=0;Z<4;Z++)C.idx.push(D[q-1][Z],D[q-1][Z+1],D[q][Z],D[q-1][Z+1],D[q][Z+1],D[q][Z]);let B=ni(C),V=new Uint16Array(B.pos.length/3).map((q,Z)=>Z);B.nor=Ua(B.pos,B.idx,V,V.length),F(B,0,T)}if(h.x==="kragen"){let C=ti(),L=Yt.bi.C_UpperChest,U=h.slot==="over"?1.16:1;for(let V of[-1,1]){let q=C.pos.length/3,Z=9;for(let K=0;K<=Z;K++){let et=K/Z,_t=Ut(Math.PI,.42,et),Tt=.05*U,Ft=V*Math.sin(_t)*Tt*1.1,J=-.028+Math.cos(_t)*Tt,Q=1.304-.036*et*et,pt=Ut(.026,.034,et);if([[Ft*.95,Q,J*1],[Ft*1.02,Q+.012,J*1.02],[Ft*1.45+V*.004,Q-pt*.55,-.028+(J+.028)*1.42+.01*et],[Ft*1.5+V*.012*et,Q-pt*1.25,-.028+(J+.028)*1.5+.022*et]].forEach((St,rt)=>{C.pos.push(...St),C.nor.push(Ft*8,rt>1?.4:.9,J*8),C.uv.push(et,rt/3),C.body.push(St[0],St[1],St[2]),C.ji.push(L,0,0,0),C.jw.push(255,0,0,0),C.sway.push(0)}),K<Z)for(let St=0;St<3;St++){let rt=q+K*4+St;V>0?C.idx.push(rt,rt+1,rt+4,rt+1,rt+5,rt+4):C.idx.push(rt,rt+4,rt+1,rt+1,rt+4,rt+5)}}}let D=ni(C),B=new Uint16Array(D.pos.length/3).map((V,q)=>q);D.nor=Ua(D.pos,D.idx,B,B.length),F(D)}}),this.acc(r,s,f),this.fit()}acc(t,e,n){let s=Yt.bi.C_Head,r=Yt.bi.C_Neck,a=Yt.bi.C_UpperChest,o=(g,f,h)=>{let w=ti();g(w);let y=this.uni({uK:{value:0},uA:{value:new zt},uBb:{value:new zt},uC1:{value:ye(f)},uC2:{value:ye(f)},uC3:{value:ye(f).multiplyScalar(.7)},uTr:{value:ye(f)},uP:{value:0},uPs:{value:1},uD:{value:0},uRib:{value:0},uDec:{value:ah("stern","#ffffff")},uDecOn:{value:0},uNeon:{value:0},...n}),x=this.add(ni(w),Qn(Us,y,{side:Ie,pat:1}),{c:ye(f).multiplyScalar(.35),w:.8});return x.renderOrder=4,x},c=(g,f,h,w,y,x,v)=>Array.from({length:v+1},(T,A)=>{let R=Ut(y,x,A/v);return[g[0]+Math.sin(R)*f,g[1],g[2]+Math.cos(R)*h,w]}),l=t.head,u=l&&(l.c||"#E84A4A"),d=l&&(l.c2||"#ffffff");if(l&&l.id==="cap"&&o(g=>{for(let x=0;x<=8;x++)for(let v=0;v<=20;v++){let T=x/8*1.35,A=v/20*Math.PI*2,R=ei(A,Math.PI/2-T*1.03,.15);if(g.pos.push(R[0],R[1]+.006,R[2]),g.nor.push(R[0]*8,(R[1]-1.45)*8,R[2]*8+.3),g.uv.push(0,0),g.body.push(0,1,0),g.ji.push(s,0,0,0),g.jw.push(255,0,0,0),g.sway.push(0),x<8&&v<20){let _=x*21+v;g.idx.push(_,_+20+1,_+1,_+1,_+20+1,_+20+2)}}let y=g.pos.length/3;for(let x=0;x<=3;x++)for(let v=0;v<=12;v++){let T=Ut(-1.05,1.05,v/12),A=1+x*.2*Math.cos(T*1.1),R=ei(T,.24,.15);if(g.pos.push(R[0]*(1+x*.015),R[1]+.004-x*x*.0022,-.032+(R[2]+.032)*A),g.nor.push(0,1,.2),g.uv.push(0,0),g.body.push(0,1,0),g.ji.push(s,0,0,0),g.jw.push(255,0,0,0),g.sway.push(0),x<3&&v<12){let _=y+x*13+v;g.idx.push(_,_+13,_+1,_+1,_+13,_+14)}}},u),l&&l.id==="muetze"&&(o(g=>{for(let w=0;w<=9;w++)for(let y=0;y<=24;y++){let x=w/9*1.3,v=y/24*Math.PI*2,T=ei(v,Math.PI/2-x,.17);if(g.pos.push(T[0],T[1]+.012*(1-w/9),T[2]),g.nor.push(T[0]*8,(T[1]-1.45)*8,T[2]*8+.3),g.uv.push(0,0),g.body.push(0,1,0),g.ji.push(s,0,0,0),g.jw.push(255,0,0,0),g.sway.push(0),w<9&&y<24){let A=w*25+y;g.idx.push(A,A+24+1,A+1,A+1,A+24+1,A+24+2)}}},u),o(g=>$t(Array.from({length:25},(f,h)=>[...ei(h/24*Math.PI*2,.27,.18),.0155]),7,1,0,g,s),d),o(g=>mn(g,[0,1.592,-.035],[.024,.024,.024],s,0,f=>.12*Math.sin(f[0]*20)*Math.sin(f[1]*20)*Math.sin(f[2]*20)),d)),l&&l.id==="stirnband"&&o(g=>$t(Array.from({length:25},(f,h)=>[...ei(h/24*Math.PI*2,.42,.115),.011]),7,.6,0,g,s),u),l&&l.id==="kopfhoerer"){o(g=>$t(Array.from({length:15},(f,h)=>{let w=Ut(-1.62,1.62,h/14);return[Math.sin(w)*.112,1.452+Math.cos(w)*.128,-.03,.0075,[0,0,1]]}),7,1.4,0,g,s),u);for(let g of[-1,1])o(f=>mn(f,[g*.108,1.432,-.028],[.018,.036,.034],s,0),u),o(f=>mn(f,[g*.121,1.432,-.028],[.008,.022,.02],s,0),d)}if(l&&l.id==="katze")for(let g of[-1,1])o(f=>$t([[g*.055,1.535,-.02,.028,[0,0,1]],[g*.064,1.572,-.02,.02,[0,0,1]],[g*.071,1.606,-.02,.002,[0,0,1]]],7,.45,0,f,s),u),o(f=>$t([[g*.055,1.538,-.009,.016,[0,0,1]],[g*.063,1.568,-.01,.011,[0,0,1]],[g*.069,1.592,-.013,.001,[0,0,1]]],7,.3,0,f,s),d);if(l&&l.id==="schleife"){for(let g of[-1,1])o(f=>$t([[.05,1.543,.02,.004,[0,0,1]],[.05+g*.02,1.55,.022,.017,[0,0,1]],[.05+g*.04,1.556,.02,.021,[0,0,1]],[.05+g*.048,1.557,.018,.004,[0,0,1]]],8,.5,0,f,s),u);o(g=>mn(g,[.05,1.544,.024],[.009,.01,.009],s,0),u)}if(l&&l.id==="blume"){for(let g=0;g<5;g++)o(f=>mn(f,[.083+Math.cos(g*1.257)*.013*.6,1.505+Math.sin(g*1.257)*.014,.024-Math.cos(g*1.257)*.011],[.009,.0095,.009],s,0),u);o(g=>mn(g,[.089,1.505,.029],[.006,.007,.007],s,0),"#F5B935")}l&&l.id==="krone"&&o(g=>{$t(c([0,1.548,-.03],.066,.07,.006,0,Math.PI*2,24),6,1.3,0,g,s);for(let h=0;h<10;h++){let w=h/10*Math.PI*2,y=Math.sin(w)*.066,x=-.03+Math.cos(w)*.07;$t([[y,1.546,x,.011,[Math.sin(w),0,Math.cos(w)]],[y*1.05,1.572,x,.007,[Math.sin(w),0,Math.cos(w)]],[y*1.08,1.592,x,.001,[Math.sin(w),0,Math.cos(w)]]],5,.4,0,g,s)}},u);let p=t.neck,m=p&&(p.c||"#E84A4A");if(p&&p.id==="schal"&&o(g=>{$t(c([0,1.3,-.026],.06,.062,.021,0,Math.PI*2,20),8,1,0,g,r),$t(c([0,1.279,-.022],.068,.07,.018,0,Math.PI*2,20),8,1,0,g,a),$t([[.03,1.28,.045,.016],[.036,1.24,.085,.019],[.038,1.17,.135,.021],[.04,1.08,.14,.022],[.041,1,.135,.022]],8,.35,0,g,a)},m),p&&p.id==="choker"&&o(g=>$t(c([0,1.316,-.027],.0335,.043,.005,0,Math.PI*2,20),6,1.5,0,g,r),m),p&&p.id==="kette"&&(o(g=>$t(Array.from({length:21},(f,h)=>{let w=h/20*Math.PI*2,y=(Math.cos(w)+1)/2;return[Math.sin(w)*.052,1.302-.075*y*y,-.03+Math.cos(w)*.05+.052*y*y+.012,.0019]}),5,1,0,g,a),m),o(g=>mn(g,[0,1.219,.094],[.007,.009,.005],a,0),m)),p&&p.id==="krawatte"&&o(g=>{$t([[0,1.272,.03,.012,[0,0,1]],[0,1.255,.045,.008,[0,0,1]]],6,.7,0,g,a),$t([[0,1.258,.045,.007,[0,0,1]],[0,1.2,.088,.013,[0,0,1]],[0,1.14,.13,.016,[0,0,1]],[0,1.03,.128,.02,[0,0,1]],[0,1,.125,.002,[0,0,1]]],6,.25,0,g,a)},m),p&&p.id==="nkh"){o(g=>$t(c([0,1.293,-.03],.075,.068,.007,1.1,5.18,16),7,1,0,g,a),m);for(let g of[-1,1])o(f=>mn(f,[g*.062,1.272,.028],[.024,.03,.015],a,0),m)}let b=t.glas;if(b){let g=b.c||"#1E1E2A",f=.0375,h=1.411+(this.L.b&&(this.L.b.augeY??.5)-.5)*.02,w=.083,y=b.id==="eckig"||b.id==="sonne";for(let x of[-1,1])o(v=>$t(Array.from({length:21},(T,A)=>{let R=A/20*Math.PI*2,_=y?1/Math.pow(Math.pow(Math.abs(Math.cos(R)),5)+Math.pow(Math.abs(Math.sin(R)),5),.2):1;return[x*f+Math.cos(R)*.0285*_,h+Math.sin(R)*(y?.019:.0275)*_,w-.55*Math.abs(x*f+Math.cos(R)*.0285*_)*.34,.0021]}),5,1,0,v,s),g),o(v=>$t([[x*.066,h+.006,.07,.002],[x*.098,h+.006,.02,.002],[x*.103,h-.004,-.03,.002]],5,1,0,v,s),g),b.id==="sonne"&&o(v=>{let T=v.pos.length/3;v.pos.push(x*f,h,w-.007),v.nor.push(0,.3,1),v.uv.push(0,0),v.body.push(0,1,0),v.ji.push(s,0,0,0),v.jw.push(255,0,0,0),v.sway.push(0);for(let A=0;A<=20;A++){let R=A/20*Math.PI*2,_=1/Math.pow(Math.pow(Math.abs(Math.cos(R)),5)+Math.pow(Math.abs(Math.sin(R)),5),.2),S=x*f+Math.cos(R)*.0285*_;v.pos.push(S,h+Math.sin(R)*.019*_,w-.187*Math.abs(S)),v.nor.push(0,.3,1),v.uv.push(0,0),v.body.push(0,1,0),v.ji.push(s,0,0,0),v.jw.push(255,0,0,0),v.sway.push(0),A&&v.idx.push(T,T+A,T+A+1)}},"#232334");o(x=>$t([[-.012,h+.004,w-.001,.002],[0,h+.007,w+.001,.002],[.012,h+.004,w-.001,.002]],5,1,0,x,s),g)}if(e.ear)for(let g of[-1,1])o(f=>e.ear===1?mn(f,[g*.094,1.372,-.022],[.0042,.0042,.0042],s,0):$t(Array.from({length:13},(h,w)=>{let y=w/12*Math.PI*2;return[g*.095,1.36+Math.cos(y)*.0125,-.022+Math.sin(y)*.0125,.0019]}),5,1,0,f,s),e.earC||"#F5B935")}shape(t,e,n){let s=t.attributes.position.array,r=A=>(n[A]??.5)*2-1,a=1+r("augeG")*.22,o=1+r("augeH")*.2,c=r("augeA")*.007,l=r("augeY")*.009,u=r("augeN")*.28,d=r("kiefer")*.16,p=r("kinn")*.016,m=r("gesichtB")*.1,b=r("wangen")*.07,g=r("nase")*.6,f=r("mundB")*.3,h=r("mundY")*.006,w=r("ohr"),y=r("ohrS"),x=r("braueY")*.007,v=r("braueD"),T=r("braueN")*.3;for(let A=0;A<s.length;A+=3){let R=s[A],_=s[A+1],S=s[A+2],P=R,F=_,C=S,L=R<0?-1:1,U=A/3,D=e.uv[U*2],B=e.uv[U*2+1],V=D>.5&&B<.24&&e===Yt.parts.glanz,q=.0375*L,Z=1.41,K=R-q,et=_-Z,_t=Math.hypot(K*.85,et),Tt=S>.02?Nt(.045,.021,_t):0;if(Tt>0&&!V){let St=u*L,rt=Math.cos(St),Xt=Math.sin(St),ge=K*a,Wt=et*a*o,Kt=ge*rt-Wt*Xt,ee=ge*Xt+Wt*rt;R+=(Kt-K+c*L)*Tt,_+=(ee-et+l)*Tt}if(V){let St=R-q;_+=x+(_-1.437)*v*.5+St*L*-T*.6,S+=8e-4}let Ft=S>.03?Nt(.036,.016,Math.hypot(P*.8,F-1.36)):0;Ft>0&&(R+=P*f*Ft,_+=h*Ft);let J=S>.06?Nt(.014,.003,Math.hypot(P,F-1.383)):0;S+=J*g*.009;let Q=Nt(1.395,1.335,F);R*=1+d*Q*(1-Nt(0,-.04,C)*.5);let pt=Nt(1.36,1.325,F)*Nt(0,.05,C);if(_-=p*pt,R*=1+m*Nt(1.5,1.44,F)*Nt(-.05,0,C),R*=1+b*Nt(.03,0,Math.abs(F-1.375))*Nt(0,.03,C),e===Yt.parts.gesicht&&(D<.12||D>.38)&&(B<.09||B>.43)&&Math.abs(P)>.082){let St=.086*L,rt=1+w*.45;R=St+(R-St)*rt,_=1.405+(_-1.405)*rt,S=-.02+(S+.02)*rt,y>0&&F>1.41&&(_+=y*.045*Nt(1.41,1.44,F),R+=L*y*.022*Nt(1.41,1.44,F),S-=y*.012)}s[A]=R,s[A+1]=_,s[A+2]=S}}fit(){this.hgt=this.S.h}tune(t){this.L=t,this.S=il(t.b||{}),this.fit(),this.fkey="",this.fgeo.forEach(e=>{let n=e[0].attributes.position;n.array.set(e[1].pos),this.shape(e[0],e[1],t.b||{}),e[2]=n.array.slice(),n.needsUpdate=!0})}setPose(t,e){this.act!==t&&(this.act=t,this.actT=0),this.ao=e||{}}morph(){let t=this.fw,e="";for(let n in t)t[n]>.004&&(e+=n+t[n].toFixed(2));e!==this.fkey&&(this.fkey=e,this.fgeo.forEach(([n,s,r])=>{let a=n.attributes.position.array;a.set(r);for(let o in t){let c=t[o],l=s.mo[o];if(!l||c<.004)continue;let[u,d]=l;for(let p=0;p<u.length;p++){let m=u[p]*3;a[m]+=d[p*3]*c,a[m+1]+=d[p*3+1]*c,a[m+2]+=d[p*3+2]*c}}n.attributes.position.needsUpdate=!0}))}step(t){t=Math.min(t,.1),this.t+=t,this.actT+=t;let e=this.t,n=1-Math.exp(-t*(this.snap?1e3:9)),s=(Fn[this.act]||Fn.idle)(this.actT,e,this.ao||{}),r=s.r||{};for(let m in this.cur)r[m]||(r[m]=[0,0,0]);for(let m in r){let b=this.cur[m]||(this.cur[m]=[0,0,0]),g=s.fast?1:n;for(let f=0;f<3;f++)b[f]+=(r[m][f]-b[f])*(s.fast&&this.actT>.35?1:n)}let a=s.hip||[0,0,0];for(let m=0;m<3;m++)this.hip[m]+=(a[m]-this.hip[m])*(s.fast&&this.actT>.35?1:n);let o=1-Math.exp(-t*7);this.lk[0]+=(this.look[0]-this.lk[0])*o,this.lk[1]+=(this.look[1]-this.lk[1])*o;let c=Object.assign({},s.f,this.face);this.blinkT-=t,this.blinkT<-.13&&(this.blinkT=1.8+Math.random()*3.6);let l=(c.EYE_Joy||0)+(c.EYE_Close||0)>.3;this.blinkT<0&&!l&&(c.EYE_Close=1);let u=1-Math.exp(-t*(this.snap?1e3:22));new Set([...Object.keys(c),...Object.keys(this.fw)]).forEach(m=>{this.fw[m]=(this.fw[m]||0)+((c[m]||0)-(this.fw[m]||0))*u}),this.morph(),this.bones();let d=this.W[Yt.bi.C_Head],p=oh.set(d.elements[12],d.elements[13],d.elements[14]).applyMatrix4(this.root.matrixWorld).clone();if(this.lastH){let m=p.clone().sub(this.lastH).divideScalar(Math.max(t,.008));if(m.length()<4){let b=t0.setFromRotationMatrix(Si.multiplyMatrices(this.root.matrixWorld,d)).invert();m.applyQuaternion(b),this.swV.addScaledVector(this.sw,-55*t).addScaledVector(m,-.9*t).multiplyScalar(Math.exp(-t*5)),this.sw.addScaledVector(this.swV,t);let g=this.sw.length();g>.05&&this.sw.multiplyScalar(.05/g)}}this.sw.x+=Math.sin(e*1.3)*4e-5,this.lastH=p}bones(){let t=Yt.bones,e=this.S,n=this.W,s=this.cur;this.root.updateMatrixWorld();for(let r=0;r<t.length;r++){let a=t[r],o=a[1],c=a[0],l=a[2],u=a[3],d=a[4];if(o>=0){l-=t[o][2],u-=t[o][3],d-=t[o][4];let w=e.len[c]||e.kid[t[o][0]];w&&(l*=w[0],u*=w[1],d*=w[2]);let y=e.off[c];y&&(l+=y[0],u+=y[1],d+=y[2])}else u=e.hip+this.hip[1],l+=this.hip[0],d+=this.hip[2];let p=s[c]||[0,0,0],m=p[0],b=p[1],g=p[2];c==="C_Head"&&(b+=this.lk[0]*.55,m-=this.lk[1]*.35),c==="C_Neck"&&(b+=this.lk[0]*.25,m-=this.lk[1]*.12),(c==="L_FaceEye"||c==="R_FaceEye")&&(b+=this.lk[0]*.13,m-=this.lk[1]*.09),Si.makeRotationFromEuler(e0.set(m,b,g,"YXZ")),Si.setPosition(l,u,d),o>=0?n[r].multiplyMatrices(n[o],Si):n[r].copy(Si);let f=e.own[c]||[1,1,1],h=new fe().copy(n[r]).scale(oh.set(f[0],f[1],f[2]));Si.makeTranslation(-a[2],-a[3],-a[4]),h.multiply(Si),h.toArray(this.bd,r*16)}this.bt.needsUpdate=!0}at(t){let e=this.W[Yt.bi[t]].elements;return new G(e[12],e[13],e[14]).applyMatrix4(this.root.matrixWorld)}dispose(){this.meshes.forEach(t=>{t.geometry.dispose(),t.material.dispose()}),this.bt.dispose()}};function n0(){if(bi)return bi;let i=document.createElement("canvas");return bi=new Ca({canvas:i,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"low-power"}),bi.setClearColor(0,0),bi.outputColorSpace="srgb-linear",bi.sortObjects=!0,i.addEventListener("webglcontextlost",t=>{t.preventDefault()}),bi}var On=new Ue(22,1,.05,40);function i0(i,t,e){e=e||{};let n=n0(),s=t.width,r=t.height;if(!s||!r)return;let a=n.domElement;(a.width<s||a.height<r)&&(n.setPixelRatio(1),n.setSize(Math.max(a.width,s),Math.max(a.height,r),!1));let o=e.span||i.hgt*1.1,c=e.ty??i.hgt*.5,l=o/2/Math.tan(11*Math.PI/180),u=e.yaw||0,d=e.pitch||0;On.aspect=s/r,On.position.set(Math.sin(u)*Math.cos(d)*l+(e.tx||0),c+Math.sin(d)*l,Math.cos(u)*Math.cos(d)*l),On.up.set(0,1,0),d>1.4&&On.up.set(0,0,-1),On.lookAt(e.tx||0,c,0),On.updateProjectionMatrix(),On.updateMatrixWorld();let p=(e.line||1.5)*2/r*Math.max(1,r/700);i.meshes.forEach(g=>{g.userData.line&&(g.material.uniforms.uOut.value=p*g.userData.line)}),n.setScissorTest(!0);let m=0;n.setViewport(0,m,s,r),n.setScissor(0,m,s,r),n.clear(),n.render(i.scene,On);let b=t.getContext("2d");b.clearRect(0,0,s,r),b.drawImage(a,0,a.height-r,s,r,0,0,s,r),i.view={cam:On.clone(),w:s,h:r}}function hh(i,t){if(!i.view)return null;let e=i.at(t).project(i.view.cam);return[(e.x+1)/2,(1-e.y)/2]}var lh={kopf:["C_Head"],bauch:["C_Spine"],handL:["L_Hand"],handR:["R_Hand"],fuss:["L_Foot","R_Foot","L_ToeBase","R_ToeBase"],arm:["L_LowerArm","R_LowerArm","L_UpperArm","R_UpperArm"],bein:["L_LowerLeg","R_LowerLeg"]};function s0(i,t,e){let n=null,s=9;for(let r in lh)for(let a of lh[r]){let o=hh(i,a);if(!o)continue;let c=i.view.w/i.view.h,l=e-o[1]+(r==="kopf"?.05:0),u=Math.hypot((t-o[0])*c,l)*(r==="kopf"?.75:1);u<s&&(s=u,n=r)}return s<.14?n:null}var Fs=null,r0=()=>{if(Fs!==null)return Fs;try{Fs=!!document.createElement("canvas").getContext("webgl2")}catch{Fs=!1}return Fs};window.wuselFigur3D=async(i,t)=>{await ch();let e=new Na;e.set(window.wusel3D?window.wusel3D.lookOf(t):{b:{},f:{skin:"#FFE3CF",hair:"#3A2550",eye:"#8B66F5",hs:"bob"},w:{}});let n=new yn;n.add(e.root),e.root.scale.setScalar(1/e.hgt),e.meshes.forEach(r=>{r.userData.line&&(r.material.uniforms.uOut.value=.0035*r.userData.line)});let s=0;return{object:n,figur:e,update(r,a){a==="walk"&&(s+=r*.95),e.setPose(Fn[a]?a:"idle",a==="walk"?{ph:s}:{}),e.step(r)},dispose(){e.dispose()}}};window.wuselFigur={load:ch,supported:r0,ready:()=>!!Yt,make:()=>new Na,draw:i0,spot:hh,hit:s0,SLIDERS:ih,HAIRS:Wm,WEAR:fl,DECALS:Qm,POSES:Object.keys(Fn)};})();
