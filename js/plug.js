/* Connecteur RJ45 en 3D. Contient Three.js r180, licence MIT, https://threejs.org/license */
var sl=Uint8Array.fromBase64||(()=>{for(var i=new Uint8Array(128),e=0;e<64;e++)i[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return t=>{for(var n=t.length,s=new Uint8Array((n-(t[n-1]=="=")-(t[n-2]=="="))*3/4|0),r=0,a=0;r<n;){var o=i[t.charCodeAt(r++)],c=i[t.charCodeAt(r++)],l=i[t.charCodeAt(r++)],h=i[t.charCodeAt(r++)];s[a++]=o<<2|c>>4,s[a++]=c<<4|l>>2,s[a++]=l<<6|h}return s}})();var Rl=0,vo=1,Cl=2;var yo=1,Or=2,hn=3,Xt=0,Mt=1,Zt=2,wn=0,Qn=1,Is=2,Mo=3,So=4,Br=5,On=100,Il=101,Pl=102,Ll=103,Dl=104,Ul=200,zr=201,Nl=202,Fl=203,lr=204,Pi=205,Ol=206,Bl=207,zl=208,Hl=209,Vl=210,kl=211,Gl=212,Wl=213,Xl=214,Hr=0,Vr=1,kr=2,jn=3,Gr=4,Wr=5,Xr=6,qr=7,bo=0,ql=1,Yl=2,An=0,Zl=1,$l=2,Jl=3,Kl=4,Ql=5,jl=6,Yr=7;var Eo=300,ri=301,ai=302,Zr=303,$r=304,Ps=306,ei=1e3,Fn=1001,cr=1002,qt=1003,ec=1004;var Ls=1005;var nn=1006,Jr=1007;var Wn=1008;var an=1009,To=1010,wo=1011,Xi=1012,Kr=1013,Xn=1014,un=1015,qi=1016,Qr=1017,jr=1018,Yi=1020,Ao=35902,Ro=35899,Co=1021,Io=1022,$t=1023,Li=1026,Zi=1027,Po=1028,ea=1029,Lo=1030,ta=1031;var na=1033,Ds=33776,Us=33777,Ns=33778,Fs=33779,ia=35840,sa=35841,ra=35842,aa=35843,oa=36196,la=37492,ca=37496,ha=37808,ua=37809,da=37810,fa=37811,pa=37812,ma=37813,ga=37814,_a=37815,xa=37816,va=37817,ya=37818,Ma=37819,Sa=37820,ba=37821,Ea=36492,Ta=36494,wa=36495,Aa=36283,Ra=36284,Ca=36285,Ia=36286;var ds=2300,hr=2301,or=2302,ho=2400,uo=2401,fo=2402;var tc=3200,nc=3201;var Do=0,ic=1,Rn="",Tt="srgb",ti="srgb-linear",fs="linear",st="srgb";var Kn=7680;var po=519,sc=512,rc=513,ac=514,Uo=515,oc=516,lc=517,cc=518,hc=519,ur=35044;var No="300 es",tn=2e3,ps=2001;var Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rl=1234567,ls=Math.PI/180,Di=180/Math.PI;function yn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]+"-"+bt[e&255]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[t&63|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function Fo(i,e){return(i%e+e)%e}function Zc(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function $c(i,e,t){return i!==e?(t-i)/(e-i):0}function cs(i,e,t){return(1-t)*i+t*e}function Jc(i,e,t,n){return cs(i,e,1-Math.exp(-t*n))}function Kc(i,e=1){return e-Math.abs(Fo(i,e*2)-e)}function Qc(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jc(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function eh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function th(i,e){return i+Math.random()*(e-i)}function nh(i){return i*(.5-Math.random())}function ih(i){i!==void 0&&(rl=i);let e=rl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sh(i){return i*ls}function rh(i){return i*Di}function ah(i){return(i&i-1)===0&&i!==0}function oh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ch(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*x,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*x,o*l);break;case"ZYZ":i.set(c*x,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function en(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function it(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Os={DEG2RAD:ls,RAD2DEG:Di,generateUUID:yn,clamp:qe,euclideanModulo:Fo,mapLinear:Zc,inverseLerp:$c,lerp:cs,damp:Jc,pingpong:Kc,smoothstep:Qc,smootherstep:jc,randInt:eh,randFloat:th,randFloatSpread:nh,seededRandom:ih,degToRad:sh,radToDeg:rh,isPowerOfTwo:ah,ceilPowerOfTwo:oh,floorPowerOfTwo:lh,setQuaternionFromProperEuler:ch,normalize:it,denormalize:en},Re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],x=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=x,e[t+3]=v;return}if(u!==v||c!==f||l!==p||h!==x){let m=1-o,d=c*f+l*p+h*x+u*v,w=d>=0?1:-1,E=1-d*d;if(E>Number.EPSILON){let C=Math.sqrt(E),R=Math.atan2(C,d*w);m=Math.sin(m*R)/C,o=Math.sin(o*R)/C}let S=o*w;if(c=c*m+f*S,l=l*m+p*S,h=h*m+x*S,u=u*m+v*S,m===1-o){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+h*u+c*p-l*f,e[t+1]=c*x+h*f+l*u-o*p,e[t+2]=l*x+h*p+o*f-c*u,e[t+3]=h*x-o*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*p*x,this._y=l*p*u-f*h*x,this._z=l*h*x+f*p*u,this._w=l*h*u-f*p*x;break;case"YXZ":this._x=f*h*u+l*p*x,this._y=l*p*u-f*h*x,this._z=l*h*x-f*p*u,this._w=l*h*u+f*p*x;break;case"ZXY":this._x=f*h*u-l*p*x,this._y=l*p*u+f*h*x,this._z=l*h*x+f*p*u,this._w=l*h*u-f*p*x;break;case"ZYX":this._x=f*h*u-l*p*x,this._y=l*p*u+f*h*x,this._z=l*h*x-f*p*u,this._w=l*h*u+f*p*x;break;case"YZX":this._x=f*h*u+l*p*x,this._y=l*p*u+f*h*x,this._z=l*h*x-f*p*u,this._w=l*h*u-f*p*x;break;case"XZY":this._x=f*h*u-l*p*x,this._y=l*p*u-f*h*x,this._z=l*h*x+f*p*u,this._w=l*h*u+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(al.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return za.copy(this).projectOnVector(e),this.sub(za)}reflect(e){return this.sub(za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},za=new U,al=new bn,Ve=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],x=n[8],v=s[0],m=s[3],d=s[6],w=s[1],E=s[4],S=s[7],C=s[2],R=s[5],L=s[8];return r[0]=a*v+o*w+c*C,r[3]=a*m+o*E+c*R,r[6]=a*d+o*S+c*L,r[1]=l*v+h*w+u*C,r[4]=l*m+h*E+u*R,r[7]=l*d+h*S+u*L,r[2]=f*v+p*w+x*C,r[5]=f*m+p*E+x*R,r[8]=f*d+p*S+x*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,p=l*r-a*c,x=t*u+n*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ha.makeScale(e,t)),this}rotate(e){return this.premultiply(Ha.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ha=new Ve;function Oo(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uc(){let i=ms("canvas");return i.style.display="block",i}var ol={};function Ui(i){i in ol||(ol[i]=!0,console.warn(i))}function dc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ll=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cl=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hh(){let i={enabled:!0,workingColorSpace:ti,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===st&&(s.r=Mn(s.r),s.g=Mn(s.g),s.b=Mn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rn?fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ui("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ui("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ti]:{primaries:e,whitePoint:n,transfer:fs,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:st,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}var Je=hh();function Mn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ii(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xi,dr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xi===void 0&&(xi=ms("canvas")),xi.width=e.width,xi.height=e.height;let s=xi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mn(t[n]/255)*255):t[n]=Mn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},uh=0,Ni=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Va(s[a].image)):r.push(Va(s[a]))}else r=Va(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dh=0,ka=new U,Dt=class i extends Sn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fn,s=Fn,r=nn,a=Wn,o=$t,c=an,l=i.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=yn(),this.name="",this.source=new Ni(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ka).x}get height(){return this.source.getSize(ka).y}get depth(){return this.source.getSize(ka).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ei:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ei:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Eo;Dt.DEFAULT_ANISOTROPY=1;var dt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],x=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,S=(p+1)/2,C=(d+1)/2,R=(h+f)/4,L=(u+v)/4,O=(x+m)/4;return E>S&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=L/n):S>C?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=R/s,r=O/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=L/r,s=O/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fr=class extends Sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Dt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ni(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends fr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gs=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pr=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kt):Kt.fromBufferAttribute(r,a),Kt.applyMatrix4(e.matrixWorld),this.expandByPoint(Kt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ks.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(e.matrixWorld),this.union(ks)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kt),Kt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ss),Gs.subVectors(this.max,ss),vi.subVectors(e.a,ss),yi.subVectors(e.b,ss),Mi.subVectors(e.c,ss),Cn.subVectors(yi,vi),In.subVectors(Mi,yi),Yn.subVectors(vi,Mi);let t=[0,-Cn.z,Cn.y,0,-In.z,In.y,0,-Yn.z,Yn.y,Cn.z,0,-Cn.x,In.z,0,-In.x,Yn.z,0,-Yn.x,-Cn.y,Cn.x,0,-In.y,In.x,0,-Yn.y,Yn.x,0];return!Ga(t,vi,yi,Mi,Gs)||(t=[1,0,0,0,1,0,0,0,1],!Ga(t,vi,yi,Mi,Gs))?!1:(Ws.crossVectors(Cn,In),t=[Ws.x,Ws.y,Ws.z],Ga(t,vi,yi,Mi,Gs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pn=[new U,new U,new U,new U,new U,new U,new U,new U],Kt=new U,ks=new Bn,vi=new U,yi=new U,Mi=new U,Cn=new U,In=new U,Yn=new U,ss=new U,Gs=new U,Ws=new U,Zn=new U;function Ga(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zn.fromArray(i,r);let o=s.x*Math.abs(Zn.x)+s.y*Math.abs(Zn.y)+s.z*Math.abs(Zn.z),c=e.dot(Zn),l=t.dot(Zn),h=n.dot(Zn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var fh=new Bn,rs=new U,Wa=new U,Fi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rs.subVectors(e,this.center);let t=rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(rs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rs.copy(e.center).add(Wa)),this.expandByPoint(rs.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mn=new U,Xa=new U,Xs=new U,Pn=new U,qa=new U,qs=new U,Ya=new U,_s=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mn.copy(this.origin).addScaledVector(this.direction,t),mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xa.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),Pn.copy(this.origin).sub(Xa);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xs),o=Pn.dot(this.direction),c=-Pn.dot(Xs),l=Pn.lengthSq(),h=Math.abs(1-a*a),u,f,p,x;if(h>0)if(u=a*c-o,f=a*o-c,x=r*h,u>=0)if(f>=-x)if(f<=x){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-x?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=x?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xa).addScaledVector(Xs,f),p}intersectSphere(e,t){mn.subVectors(e.center,this.origin);let n=mn.dot(this.direction),s=mn.dot(mn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mn)!==null}intersectTriangle(e,t,n,s,r){qa.subVectors(t,e),qs.subVectors(n,e),Ya.crossVectors(qa,qs);let a=this.direction.dot(Ya),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pn.subVectors(this.origin,e);let c=o*this.direction.dot(qs.crossVectors(Pn,qs));if(c<0)return null;let l=o*this.direction.dot(qa.cross(Pn));if(l<0||c+l>a)return null;let h=-o*Pn.dot(Ya);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,f,p,x,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,p,x,v,m)}set(e,t,n,s,r,a,o,c,l,h,u,f,p,x,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=x,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Si.setFromMatrixColumn(e,0).length(),r=1/Si.setFromMatrixColumn(e,1).length(),a=1/Si.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,x=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+x*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=x+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,p=c*u,x=l*h,v=l*u;t[0]=f+v*o,t[4]=x*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-x,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,p=c*u,x=l*h,v=l*u;t[0]=f-v*o,t[4]=-a*u,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,p=a*u,x=o*h,v=o*u;t[0]=c*h,t[4]=x*l-p,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=p*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,x=o*c,v=o*l;t[0]=c*h,t[4]=v-f*u,t[8]=x*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+x,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*c,p=a*l,x=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=a*h,t[9]=p*u-x,t[2]=x*u-p,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ph,e,mh)}lookAt(e,t,n){let s=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),Ln.crossVectors(n,Ot),Ln.lengthSq()===0&&(Math.abs(n.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),Ln.crossVectors(n,Ot)),Ln.normalize(),Ys.crossVectors(Ot,Ln),s[0]=Ln.x,s[4]=Ys.x,s[8]=Ot.x,s[1]=Ln.y,s[5]=Ys.y,s[9]=Ot.y,s[2]=Ln.z,s[6]=Ys.z,s[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],x=n[2],v=n[6],m=n[10],d=n[14],w=n[3],E=n[7],S=n[11],C=n[15],R=s[0],L=s[4],O=s[8],M=s[12],y=s[1],P=s[5],z=s[9],k=s[13],Y=s[2],$=s[6],X=s[10],ne=s[14],H=s[3],oe=s[7],me=s[11],Se=s[15];return r[0]=a*R+o*y+c*Y+l*H,r[4]=a*L+o*P+c*$+l*oe,r[8]=a*O+o*z+c*X+l*me,r[12]=a*M+o*k+c*ne+l*Se,r[1]=h*R+u*y+f*Y+p*H,r[5]=h*L+u*P+f*$+p*oe,r[9]=h*O+u*z+f*X+p*me,r[13]=h*M+u*k+f*ne+p*Se,r[2]=x*R+v*y+m*Y+d*H,r[6]=x*L+v*P+m*$+d*oe,r[10]=x*O+v*z+m*X+d*me,r[14]=x*M+v*k+m*ne+d*Se,r[3]=w*R+E*y+S*Y+C*H,r[7]=w*L+E*P+S*$+C*oe,r[11]=w*O+E*z+S*X+C*me,r[15]=w*M+E*k+S*ne+C*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],x=e[3],v=e[7],m=e[11],d=e[15];return x*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*p-n*c*p)+v*(+t*c*p-t*l*f+r*a*f-s*a*p+s*l*h-r*c*h)+m*(+t*l*u-t*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+d*(-s*o*h-t*c*u+t*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],x=e[12],v=e[13],m=e[14],d=e[15],w=u*m*l-v*f*l+v*c*p-o*m*p-u*c*d+o*f*d,E=x*f*l-h*m*l-x*c*p+a*m*p+h*c*d-a*f*d,S=h*v*l-x*u*l+x*o*p-a*v*p-h*o*d+a*u*d,C=x*u*c-h*v*c-x*o*f+a*v*f+h*o*m-a*u*m,R=t*w+n*E+s*S+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return e[0]=w*L,e[1]=(v*f*r-u*m*r-v*s*p+n*m*p+u*s*d-n*f*d)*L,e[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*d+n*c*d)*L,e[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*p-n*c*p)*L,e[4]=E*L,e[5]=(h*m*r-x*f*r+x*s*p-t*m*p-h*s*d+t*f*d)*L,e[6]=(x*c*r-a*m*r-x*s*l+t*m*l+a*s*d-t*c*d)*L,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*p+t*c*p)*L,e[8]=S*L,e[9]=(x*u*r-h*v*r-x*n*p+t*v*p+h*n*d-t*u*d)*L,e[10]=(a*v*r-x*o*r+x*n*l-t*v*l-a*n*d+t*o*d)*L,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*p-t*o*p)*L,e[12]=C*L,e[13]=(h*v*s-x*u*s+x*n*f-t*v*f-h*n*m+t*u*m)*L,e[14]=(x*o*s-a*v*s-x*n*c+t*v*c+a*n*m-t*o*m)*L,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*f+t*o*f)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,p=r*h,x=r*u,v=a*h,m=a*u,d=o*u,w=c*l,E=c*h,S=c*u,C=n.x,R=n.y,L=n.z;return s[0]=(1-(v+d))*C,s[1]=(p+S)*C,s[2]=(x-E)*C,s[3]=0,s[4]=(p-S)*R,s[5]=(1-(f+d))*R,s[6]=(m+w)*R,s[7]=0,s[8]=(x+E)*L,s[9]=(m-w)*L,s[10]=(1-(f+v))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Si.set(s[0],s[1],s[2]).length(),a=Si.set(s[4],s[5],s[6]).length(),o=Si.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qt.copy(this);let l=1/r,h=1/a,u=1/o;return Qt.elements[0]*=l,Qt.elements[1]*=l,Qt.elements[2]*=l,Qt.elements[4]*=h,Qt.elements[5]*=h,Qt.elements[6]*=h,Qt.elements[8]*=u,Qt.elements[9]*=u,Qt.elements[10]*=u,t.setFromRotationMatrix(Qt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=tn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),x,v;if(c)x=r/(a-r),v=a*r/(a-r);else if(o===tn)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ps)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=tn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),x,v;if(c)x=1/(a-r),v=a/(a-r);else if(o===tn)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===ps)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Si=new U,Qt=new ut,ph=new U(0,0,0),mh=new U(1,1,1),Ln=new U,Ys=new U,Ot=new U,hl=new ut,ul=new bn,sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ul.setFromEuler(this),this.setFromQuaternion(ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var Oi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gh=0,dl=new U,bi=new bn,gn=new ut,Zs=new U,as=new U,_h=new U,xh=new bn,fl=new U(1,0,0),pl=new U(0,1,0),ml=new U(0,0,1),gl={type:"added"},vh={type:"removed"},Ei={type:"childadded",child:null},Za={type:"childremoved",child:null},Pt=class i extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new sn,n=new bn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Ve}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.multiply(bi),this}rotateOnWorldAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.premultiply(bi),this}rotateX(e){return this.rotateOnAxis(fl,e)}rotateY(e){return this.rotateOnAxis(pl,e)}rotateZ(e){return this.rotateOnAxis(ml,e)}translateOnAxis(e,t){return dl.copy(e).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fl,e)}translateY(e){return this.translateOnAxis(pl,e)}translateZ(e){return this.translateOnAxis(ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zs.copy(e):Zs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(as,Zs,this.up):gn.lookAt(Zs,as,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),bi.setFromRotationMatrix(gn),this.quaternion.premultiply(bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gl),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vh),Za.child=e,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gl),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,_h),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,xh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Pt.DEFAULT_UP=new U(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jt=new U,_n=new U,$a=new U,xn=new U,Ti=new U,wi=new U,_l=new U,Ja=new U,Ka=new U,Qa=new U,ja=new dt,eo=new dt,to=new dt,Nn=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),jt.subVectors(e,t),s.cross(jt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){jt.subVectors(s,t),_n.subVectors(n,t),$a.subVectors(e,t);let a=jt.dot(jt),o=jt.dot(_n),c=jt.dot($a),l=_n.dot(_n),h=_n.dot($a),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-o*h)*f,x=(a*h-o*c)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xn.x),c.addScaledVector(a,xn.y),c.addScaledVector(o,xn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return ja.setScalar(0),eo.setScalar(0),to.setScalar(0),ja.fromBufferAttribute(e,t),eo.fromBufferAttribute(e,n),to.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ja,r.x),a.addScaledVector(eo,r.y),a.addScaledVector(to,r.z),a}static isFrontFacing(e,t,n,s){return jt.subVectors(n,t),_n.subVectors(e,t),jt.cross(_n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jt.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),jt.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ti.subVectors(s,n),wi.subVectors(r,n),Ja.subVectors(e,n);let c=Ti.dot(Ja),l=wi.dot(Ja);if(c<=0&&l<=0)return t.copy(n);Ka.subVectors(e,s);let h=Ti.dot(Ka),u=wi.dot(Ka);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ti,a);Qa.subVectors(e,r);let p=Ti.dot(Qa),x=wi.dot(Qa);if(x>=0&&p<=x)return t.copy(r);let v=p*l-c*x;if(v<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(wi,o);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return _l.subVectors(r,s),o=(u-h)/(u-h+(p-x)),t.copy(s).addScaledVector(_l,o);let d=1/(m+v+f);return a=v*d,o=f*d,t.copy(n).addScaledVector(Ti,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},$s={h:0,s:0,l:0};function no(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Je.workingColorSpace){if(e=Fo(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=no(a,r,e+1/3),this.g=no(a,r,e),this.b=no(a,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=fc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mn(e.r),this.g=Mn(e.g),this.b=Mn(e.b),this}copyLinearToSRGB(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Je.workingToColorSpace(Et.copy(this),e),Math.round(qe(Et.r*255,0,255))*65536+Math.round(qe(Et.g*255,0,255))*256+Math.round(qe(Et.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Et.copy(this),t);let n=Et.r,s=Et.g,r=Et.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=Tt){Je.workingToColorSpace(Et.copy(this),e);let t=Et.r,n=Et.g,s=Et.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL($s);let n=cs(Dn.h,$s.h,t),s=cs(Dn.s,$s.s,t),r=cs(Dn.l,$s.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Et=new Xe;Xe.NAMES=fc;var yh=0,zn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=yn(),this.name="",this.type="Material",this.blending=Qn,this.side=Xt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lr,this.blendDst=Pi,this.blendEquation=On,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=jn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=po,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kn,this.stencilZFail=Kn,this.stencilZPass=Kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qn&&(n.blending=this.blending),this.side!==Xt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lr&&(n.blendSrc=this.blendSrc),this.blendDst!==Pi&&(n.blendDst=this.blendDst),this.blendEquation!==On&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==jn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==po&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Kn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Kn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hn=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pt=new U,Js=new Re,Mh=0,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ur,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Js.fromBufferAttribute(this,t),Js.applyMatrix3(e),this.setXY(t,Js.x,Js.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=en(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=en(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=en(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=en(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=en(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ur&&(e.usage=this.usage),e}};var xs=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vs=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var zt=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sh=0,Wt=new ut,io=new Pt,Ai=new U,Bt=new Bn,os=new Bn,vt=new U,Ht=class i extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oo(e)?vs:xs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,n){return Wt.makeTranslation(e,t,n),this.applyMatrix4(Wt),this}scale(e,t,n){return Wt.makeScale(e,t,n),this.applyMatrix4(Wt),this}lookAt(e){return io.lookAt(e),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bt.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];os.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Bt.min,os.min),Bt.expandByPoint(vt),vt.addVectors(Bt.max,os.max),Bt.expandByPoint(vt)):(Bt.expandByPoint(os.min),Bt.expandByPoint(os.max))}Bt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)vt.fromBufferAttribute(o,l),c&&(Ai.fromBufferAttribute(e,l),vt.add(Ai)),s=Math.max(s,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let O=0;O<n.count;O++)o[O]=new U,c[O]=new U;let l=new U,h=new U,u=new U,f=new Re,p=new Re,x=new Re,v=new U,m=new U;function d(O,M,y){l.fromBufferAttribute(n,O),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,O),p.fromBufferAttribute(r,M),x.fromBufferAttribute(r,y),h.sub(l),u.sub(l),p.sub(f),x.sub(f);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(P),o[O].add(v),o[M].add(v),o[y].add(v),c[O].add(m),c[M].add(m),c[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let O=0,M=w.length;O<M;++O){let y=w[O],P=y.start,z=y.count;for(let k=P,Y=P+z;k<Y;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let E=new U,S=new U,C=new U,R=new U;function L(O){C.fromBufferAttribute(s,O),R.copy(C);let M=o[O];E.copy(M),E.sub(C.multiplyScalar(C.dot(M))).normalize(),S.crossVectors(R,M);let P=S.dot(c[O])<0?-1:1;a.setXYZW(O,E.x,E.y,E.z,P)}for(let O=0,M=w.length;O<M;++O){let y=w[O],P=y.start,z=y.count;for(let k=P,Y=P+z;k<Y;k+=3)L(e.getX(k+0)),L(e.getX(k+1)),L(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),p=0,x=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*h;for(let d=0;d<h;d++)f[x++]=l[p++]}return new yt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xl=new ut,$n=new _s,Ks=new Fi,vl=new U,Qs=new U,js=new U,er=new U,so=new U,tr=new U,yl=new U,nr=new U,mt=class extends Pt{constructor(e=new Ht,t=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){tr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(so.fromBufferAttribute(u,e),a?tr.addScaledVector(so,h):tr.addScaledVector(so.sub(t),h))}t.add(tr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),$n.copy(e.ray).recast(e.near),!(Ks.containsPoint($n.origin)===!1&&($n.intersectSphere(Ks,vl)===null||$n.origin.distanceToSquared(vl)>(e.far-e.near)**2))&&(xl.copy(r).invert(),$n.copy(e.ray).applyMatrix4(xl),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$n)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let m=f[x],d=a[m.materialIndex],w=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=w,C=E;S<C;S+=3){let R=o.getX(S),L=o.getX(S+1),O=o.getX(S+2);s=ir(this,d,e,n,l,h,u,R,L,O),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let w=o.getX(m),E=o.getX(m+1),S=o.getX(m+2);s=ir(this,a,e,n,l,h,u,w,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let m=f[x],d=a[m.materialIndex],w=Math.max(m.start,p.start),E=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=w,C=E;S<C;S+=3){let R=S,L=S+1,O=S+2;s=ir(this,d,e,n,l,h,u,R,L,O),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let w=m,E=m+1,S=m+2;s=ir(this,a,e,n,l,h,u,w,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function bh(i,e,t,n,s,r,a,o){let c;if(e.side===Mt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Xt,o),c===null)return null;nr.copy(o),nr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(nr);return l<t.near||l>t.far?null:{distance:l,point:nr.clone(),object:i}}function ir(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Qs),i.getVertexPosition(c,js),i.getVertexPosition(l,er);let h=bh(i,e,t,n,Qs,js,er,yl);if(h){let u=new U;Nn.getBarycoord(yl,Qs,js,er,u),s&&(h.uv=Nn.getInterpolatedAttribute(s,o,c,l,u,new Re)),r&&(h.uv1=Nn.getInterpolatedAttribute(r,o,c,l,u,new Re)),a&&(h.normal=Nn.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};Nn.getNormal(Qs,js,er,f.normal),h.face=f,h.barycoord=u}return h}var Vn=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function x(v,m,d,w,E,S,C,R,L,O,M){let y=S/L,P=C/O,z=S/2,k=C/2,Y=R/2,$=L+1,X=O+1,ne=0,H=0,oe=new U;for(let me=0;me<X;me++){let Se=me*P-k;for(let Ge=0;Ge<$;Ge++){let We=Ge*y-z;oe[v]=We*w,oe[m]=Se*E,oe[d]=Y,l.push(oe.x,oe.y,oe.z),oe[v]=0,oe[m]=0,oe[d]=R>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(Ge/L),u.push(1-me/O),ne+=1}}for(let me=0;me<O;me++)for(let Se=0;Se<L;Se++){let Ge=f+Se+$*me,We=f+Se+$*(me+1),Ue=f+(Se+1)+$*(me+1),Ze=f+(Se+1)+$*me;c.push(Ge,We,Ze),c.push(We,Ue,Ze),H+=6}o.addGroup(p,H,M),p+=H,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function oi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function At(i){let e={};for(let t=0;t<i.length;t++){let n=oi(i[t]);for(let s in n)e[s]=n[s]}return e}function Eh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bo(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var pc={clone:oi,merge:At},Th=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Th,this.fragmentShader=wh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oi(e.uniforms),this.uniformsGroups=Eh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ys=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Un=new U,Ml=new Re,Sl=new Re,wt=class extends ys{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Di*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Di*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,Ml,Sl),t.subVectors(Sl,Ml)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ls*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ri=-90,Ci=1,mr=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wt(Ri,Ci,e,t);s.layers=this.layers,this.add(s);let r=new wt(Ri,Ci,e,t);r.layers=this.layers,this.add(r);let a=new wt(Ri,Ci,e,t);a.layers=this.layers,this.add(a);let o=new wt(Ri,Ci,e,t);o.layers=this.layers,this.add(o);let c=new wt(Ri,Ci,e,t);c.layers=this.layers,this.add(c);let l=new wt(Ri,Ci,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ms=class extends Dt{constructor(e=[],t=ri,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gr=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ms(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mt,blending:wn});r.uniforms.tEquirect.value=t;let a=new mt(s,r),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=nn),new mr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},vn=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ah={type:"move"},Bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,x=.005;l.inputState.pinching&&f>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ah)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var zi=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ur,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},It=new U,Vi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=en(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=en(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=en(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=en(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=en(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ro=new U,Rh=new U,Ch=new Ve,ln=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ro.subVectors(n,t).cross(Rh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ro),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ch.getNormalMatrix(e),s=this.coplanarPoint(ro).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jn=new Fi,Ih=new Re(.5,.5),sr=new U,ki=class{constructor(e=new ln,t=new ln,n=new ln,s=new ln,r=new ln,a=new ln){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=tn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],x=r[8],v=r[9],m=r[10],d=r[11],w=r[12],E=r[13],S=r[14],C=r[15];if(s[0].setComponents(l-a,p-h,d-x,C-w).normalize(),s[1].setComponents(l+a,p+h,d+x,C+w).normalize(),s[2].setComponents(l+o,p+u,d+v,C+E).normalize(),s[3].setComponents(l-o,p-u,d-v,C-E).normalize(),n)s[4].setComponents(c,f,m,S).normalize(),s[5].setComponents(l-c,p-f,d-m,C-S).normalize();else if(s[4].setComponents(l-c,p-f,d-m,C-S).normalize(),t===tn)s[5].setComponents(l+c,p+f,d+m,C+S).normalize();else if(t===ps)s[5].setComponents(c,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(e){Jn.center.set(0,0,0);let t=Ih.distanceTo(e.center);return Jn.radius=.7071067811865476+t,Jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sr.x=s.normal.x>0?e.max.x:e.min.x,sr.y=s.normal.y>0?e.max.y:e.min.y,sr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ni=class extends Dt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ss=class extends Dt{constructor(e,t,n=Xn,s,r,a,o=qt,c=qt,l,h=Li,u=1){if(h!==Li&&h!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ni(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bs=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Yt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Re:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,c=new ut;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(qe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(qe(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Es=class extends Yt{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_r=class extends Es{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zo(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var rr=new U,ao=new zo,oo=new zo,lo=new zo,xr=class extends Yt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(rr.subVectors(s[0],s[1]).add(s[0]),l=rr);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(rr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),ao.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,x,v,m),oo.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,x,v,m),lo.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(ao.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),oo.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),lo.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ao.calc(c),oo.calc(c),lo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bl(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Ph(i,e){let t=1-i;return t*t*e}function Lh(i,e){return 2*(1-i)*i*e}function Dh(i,e){return i*i*e}function hs(i,e,t,n){return Ph(i,e)+Lh(i,t)+Dh(i,n)}function Uh(i,e){let t=1-i;return t*t*t*e}function Nh(i,e){let t=1-i;return 3*t*t*i*e}function Fh(i,e){return 3*(1-i)*i*i*e}function Oh(i,e){return i*i*i*e}function us(i,e,t,n,s){return Uh(i,e)+Nh(i,t)+Fh(i,n)+Oh(i,s)}var vr=class extends Yt{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(us(e,s.x,r.x,a.x,o.x),us(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gi=class extends Yt{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(us(e,s.x,r.x,a.x,o.x),us(e,s.y,r.y,a.y,o.y),us(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yr=class extends Yt{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mr=class extends Yt{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sr=class extends Yt{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(hs(e,s.x,r.x,a.x),hs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends Yt{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(hs(e,s.x,r.x,a.x),hs(e,s.y,r.y,a.y),hs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},br=class extends Yt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(bl(o,c.x,l.x,h.x,u.x),bl(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},Bh=Object.freeze({__proto__:null,ArcCurve:_r,CatmullRomCurve3:xr,CubicBezierCurve:vr,CubicBezierCurve3:Gi,EllipseCurve:Es,LineCurve:yr,LineCurve3:Mr,QuadraticBezierCurve:Sr,QuadraticBezierCurve3:Ts,SplineCurve:br});var ii=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,p=[],x=[],v=[],m=[];for(let d=0;d<h;d++){let w=d*f-a;for(let E=0;E<l;E++){let S=E*u-r;x.push(S,-w,0),v.push(0,0,1),m.push(E/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let w=0;w<o;w++){let E=w+l*d,S=w+l*(d+1),C=w+1+l*(d+1),R=w+1+l*d;p.push(E,S,R),p.push(S,C,R)}this.setIndex(p),this.setAttribute("position",new zt(x,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ws=class i extends Ht{constructor(e=new Ts(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,c=new U,l=new Re,h=new U,u=[],f=[],p=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(p,2));function v(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),w(),d()}function m(E){h=e.getPointAt(E/t,h);let S=a.normals[E],C=a.binormals[E];for(let R=0;R<=s;R++){let L=R/s*Math.PI*2,O=Math.sin(L),M=-Math.cos(L);c.x=M*S.x+O*C.x,c.y=M*S.y+O*C.y,c.z=M*S.z+O*C.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function d(){for(let E=1;E<=t;E++)for(let S=1;S<=s;S++){let C=(s+1)*(E-1)+(S-1),R=(s+1)*E+(S-1),L=(s+1)*E+S,O=(s+1)*(E-1)+S;x.push(C,R,O),x.push(R,L,O)}}function w(){for(let E=0;E<=t;E++)for(let S=0;S<=s;S++)l.x=E/t,l.y=S/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Bh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var En=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tn=class extends En{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Er=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tr=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ar(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var si=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wr=class extends si{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ho,endingEnd:ho}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uo:r=e,o=2*t-n;break;case fo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case uo:a=e,c=2*n-t;break;case fo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),v=x*x,m=v*x,d=-f*m+2*f*v-f*x,w=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*x+1,E=(-1-p)*m+(1.5+p)*v+.5*x,S=p*m-p*v;for(let C=0;C!==o;++C)r[C]=d*a[h+C]+w*a[l+C]+E*a[c+C]+S*a[u+C];return r}},Ar=class extends si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Rr=class extends si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ar(t,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ar(e.times,Array),values:ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ar(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ds:t=this.InterpolantFactoryMethodDiscrete;break;case hr:t=this.InterpolantFactoryMethodLinear;break;case or:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ds;case this.InterpolantFactoryMethodLinear:return hr;case this.InterpolantFactoryMethodSmooth:return or}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&zh(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===or,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,p=u+n;for(let x=0;x!==n;++x){let v=t[u+x];if(v!==t[f+x]||v!==t[p+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Vt.prototype.ValueTypeName="";Vt.prototype.TimeBufferType=Float32Array;Vt.prototype.ValueBufferType=Float32Array;Vt.prototype.DefaultInterpolation=hr;var kn=class extends Vt{constructor(e,t,n){super(e,t,n)}};kn.prototype.ValueTypeName="bool";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=ds;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}};Cr.prototype.ValueTypeName="color";var Ir=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}};Ir.prototype.ValueTypeName="number";var Pr=class extends si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)bn.slerpFlat(r,0,a,l-o,a,l,c);return r}},As=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Pr(this.times,this.values,this.getValueSize(),e)}};As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends Vt{constructor(e,t,n){super(e,t,n)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=ds;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}};Lr.prototype.ValueTypeName="vector";var Dr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],x=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},mc=new Dr,Ur=class{constructor(e){this.manager=e!==void 0?e:mc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var co=new ut,El=new U,Tl=new U,mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;El.setFromMatrixPosition(e.matrixWorld),t.position.copy(El),Tl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tl),t.updateMatrixWorld(),co.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(co,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(co)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Rs=class extends ys{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},go=class extends mo{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wi=class extends Nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new go}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fr=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ho="\\[\\]\\.:\\/",Hh=new RegExp("["+Ho+"]","g"),Vo="[^"+Ho+"]",Vh="[^"+Ho.replace("\\.","")+"]",kh=/((?:WC+[\/:])*)/.source.replace("WC",Vo),Gh=/(WCOD+)?/.source.replace("WCOD",Vh),Wh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vo),Xh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vo),qh=new RegExp("^"+kh+Gh+Wh+Xh+"$"),Yh=["material","materials","bones","map"],_o=class{constructor(e,t,n){let s=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hh,"")}static parseTrackName(e){let t=qh.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=_o;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Am=new Float32Array(1);var wl=new ut,Cs=class{constructor(e,t,n=0,s=1/0){this.ray=new _s(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Oi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wl),this}intersectObject(e,t=!0,n=[]){return xo(e,this,n,t),n.sort(Al),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xo(e[s],this,n,t);return n.sort(Al),n}};function Al(i,e){return i.distance-e.distance}function xo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)xo(r[a],e,t,!0)}}function ko(i,e,t,n){let s=Zh(n);switch(t){case Co:return i*e;case Po:return i*e/s.components*s.byteLength;case ea:return i*e/s.components*s.byteLength;case Lo:return i*e*2/s.components*s.byteLength;case ta:return i*e*2/s.components*s.byteLength;case Io:return i*e*3/s.components*s.byteLength;case $t:return i*e*4/s.components*s.byteLength;case na:return i*e*4/s.components*s.byteLength;case Ds:case Us:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ns:case Fs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sa:case aa:return Math.max(i,16)*Math.max(e,8)/4;case ia:case ra:return Math.max(i,8)*Math.max(e,8)/2;case oa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ya:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ea:case Ta:case wa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Aa:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case Ia:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zh(i){switch(i){case an:case To:return{byteLength:1,components:1};case Xi:case wo:case qi:return{byteLength:2,components:1};case Qr:case jr:return{byteLength:2,components:4};case Xn:case Kr:case un:return{byteLength:4,components:1};case Ao:case Ro:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Jh(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<u.length;p++){let x=u[f],v=u[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let v=u[p];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Kh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qh=`#ifdef USE_ALPHAHASH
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
#endif`,jh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iu=`#ifdef USE_AOMAP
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
#endif`,su=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ru=`#ifdef USE_BATCHING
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
#endif`,au=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ou=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hu=`#ifdef USE_IRIDESCENCE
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
#endif`,uu=`#ifdef USE_BUMPMAP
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
#endif`,du=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_u=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yu=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Mu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Su=`vec3 transformedNormal = objectNormal;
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
#endif`,bu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Au="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ru=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cu=`#ifdef USE_ENVMAP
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
#endif`,Iu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pu=`#ifdef USE_ENVMAP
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
#endif`,Lu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Du=`#ifdef USE_ENVMAP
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
#endif`,Uu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ou=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bu=`#ifdef USE_GRADIENTMAP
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
}`,zu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ku=`uniform bool receiveShadow;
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
#endif`,Gu=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Wu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,$u=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ju=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,Ku=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ju=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ed=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,id=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ad=`#if defined( USE_POINTS_UV )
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
#endif`,od=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ld=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ud=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dd=`#ifdef USE_MORPHTARGETS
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
#endif`,fd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,md=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_d=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vd=`#ifdef USE_NORMALMAP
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
#endif`,yd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Md=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ed=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Td=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ad=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Id=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ld=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Dd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ud=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nd=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Fd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Od=`#ifdef USE_SKINNING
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
#endif`,Bd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zd=`#ifdef USE_SKINNING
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
#endif`,Hd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wd=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xd=`#ifdef USE_TRANSMISSION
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
#endif`,qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$d=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kd=`uniform sampler2D t2D;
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
}`,Qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nf=`#include <common>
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
}`,sf=`#if DEPTH_PACKING == 3200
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
}`,rf=`#define DISTANCE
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
}`,af=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cf=`uniform float scale;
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
}`,hf=`uniform vec3 diffuse;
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
}`,uf=`#include <common>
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
}`,df=`uniform vec3 diffuse;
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
}`,ff=`#define LAMBERT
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
}`,pf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,mf=`#define MATCAP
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
}`,gf=`#define MATCAP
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
}`,_f=`#define NORMAL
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
}`,xf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vf=`#define PHONG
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
}`,yf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Mf=`#define STANDARD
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
}`,Sf=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,bf=`#define TOON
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
}`,Ef=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Tf=`uniform float size;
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
}`,wf=`uniform vec3 diffuse;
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
}`,Af=`#include <common>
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
}`,Rf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cf=`uniform float rotation;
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
}`,If=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:Kh,alphahash_pars_fragment:Qh,alphamap_fragment:jh,alphamap_pars_fragment:eu,alphatest_fragment:tu,alphatest_pars_fragment:nu,aomap_fragment:iu,aomap_pars_fragment:su,batching_pars_vertex:ru,batching_vertex:au,begin_vertex:ou,beginnormal_vertex:lu,bsdfs:cu,iridescence_fragment:hu,bumpmap_pars_fragment:uu,clipping_planes_fragment:du,clipping_planes_pars_fragment:fu,clipping_planes_pars_vertex:pu,clipping_planes_vertex:mu,color_fragment:gu,color_pars_fragment:_u,color_pars_vertex:xu,color_vertex:vu,common:yu,cube_uv_reflection_fragment:Mu,defaultnormal_vertex:Su,displacementmap_pars_vertex:bu,displacementmap_vertex:Eu,emissivemap_fragment:Tu,emissivemap_pars_fragment:wu,colorspace_fragment:Au,colorspace_pars_fragment:Ru,envmap_fragment:Cu,envmap_common_pars_fragment:Iu,envmap_pars_fragment:Pu,envmap_pars_vertex:Lu,envmap_physical_pars_fragment:Gu,envmap_vertex:Du,fog_vertex:Uu,fog_pars_vertex:Nu,fog_fragment:Fu,fog_pars_fragment:Ou,gradientmap_pars_fragment:Bu,lightmap_pars_fragment:zu,lights_lambert_fragment:Hu,lights_lambert_pars_fragment:Vu,lights_pars_begin:ku,lights_toon_fragment:Wu,lights_toon_pars_fragment:Xu,lights_phong_fragment:qu,lights_phong_pars_fragment:Yu,lights_physical_fragment:Zu,lights_physical_pars_fragment:$u,lights_fragment_begin:Ju,lights_fragment_maps:Ku,lights_fragment_end:Qu,logdepthbuf_fragment:ju,logdepthbuf_pars_fragment:ed,logdepthbuf_pars_vertex:td,logdepthbuf_vertex:nd,map_fragment:id,map_pars_fragment:sd,map_particle_fragment:rd,map_particle_pars_fragment:ad,metalnessmap_fragment:od,metalnessmap_pars_fragment:ld,morphinstance_vertex:cd,morphcolor_vertex:hd,morphnormal_vertex:ud,morphtarget_pars_vertex:dd,morphtarget_vertex:fd,normal_fragment_begin:pd,normal_fragment_maps:md,normal_pars_fragment:gd,normal_pars_vertex:_d,normal_vertex:xd,normalmap_pars_fragment:vd,clearcoat_normal_fragment_begin:yd,clearcoat_normal_fragment_maps:Md,clearcoat_pars_fragment:Sd,iridescence_pars_fragment:bd,opaque_fragment:Ed,packing:Td,premultiplied_alpha_fragment:wd,project_vertex:Ad,dithering_fragment:Rd,dithering_pars_fragment:Cd,roughnessmap_fragment:Id,roughnessmap_pars_fragment:Pd,shadowmap_pars_fragment:Ld,shadowmap_pars_vertex:Dd,shadowmap_vertex:Ud,shadowmask_pars_fragment:Nd,skinbase_vertex:Fd,skinning_pars_vertex:Od,skinning_vertex:Bd,skinnormal_vertex:zd,specularmap_fragment:Hd,specularmap_pars_fragment:Vd,tonemapping_fragment:kd,tonemapping_pars_fragment:Gd,transmission_fragment:Wd,transmission_pars_fragment:Xd,uv_pars_fragment:qd,uv_pars_vertex:Yd,uv_vertex:Zd,worldpos_vertex:$d,background_vert:Jd,background_frag:Kd,backgroundCube_vert:Qd,backgroundCube_frag:jd,cube_vert:ef,cube_frag:tf,depth_vert:nf,depth_frag:sf,distanceRGBA_vert:rf,distanceRGBA_frag:af,equirect_vert:of,equirect_frag:lf,linedashed_vert:cf,linedashed_frag:hf,meshbasic_vert:uf,meshbasic_frag:df,meshlambert_vert:ff,meshlambert_frag:pf,meshmatcap_vert:mf,meshmatcap_frag:gf,meshnormal_vert:_f,meshnormal_frag:xf,meshphong_vert:vf,meshphong_frag:yf,meshphysical_vert:Mf,meshphysical_frag:Sf,meshtoon_vert:bf,meshtoon_frag:Ef,points_vert:Tf,points_frag:wf,shadow_vert:Af,shadow_frag:Rf,sprite_vert:Cf,sprite_frag:If},ue={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},dn={basic:{uniforms:At([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:At([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:At([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:At([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:At([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:At([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:At([ue.points,ue.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:At([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:At([ue.common,ue.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:At([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:At([ue.sprite,ue.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:At([ue.common,ue.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:At([ue.lights,ue.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};dn.physical={uniforms:At([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Pa={r:0,b:0,g:0},li=new sn,Pf=new ut;function Lf(i,e,t,n,s,r,a){let o=new Xe(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function x(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function v(E){let S=!1,C=x(E);C===null?d(o,c):C&&C.isColor&&(d(C,1),S=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,S){let C=x(S);C&&(C.isCubeTexture||C.mapping===Ps)?(h===void 0&&(h=new mt(new Vn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:oi(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Mt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,L,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),li.copy(S.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pf.makeRotationFromEuler(li)),h.material.toneMapped=Je.getTransfer(C.colorSpace)!==st,(u!==C||f!==C.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,f=C.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new mt(new ii(2,2),new rn({name:"BackgroundMaterial",uniforms:oi(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Je.getTransfer(C.colorSpace)!==st,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||f!==C.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=C,f=C.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function d(E,S){E.getRGB(Pa,Bo(i)),n.buffers.color.setClear(Pa.r,Pa.g,Pa.b,S,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),c=S,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,d(o,c)},render:v,addToRenderList:m,dispose:w}}function Df(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,P,z,k,Y){let $=!1,X=u(k,z,P);r!==X&&(r=X,l(r.object)),$=p(y,k,z,Y),$&&x(y,k,z,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(y,P,z,k),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,P,z){let k=z.wireframe===!0,Y=n[y.id];Y===void 0&&(Y={},n[y.id]=Y);let $=Y[P.id];$===void 0&&($={},Y[P.id]=$);let X=$[k];return X===void 0&&(X=f(c()),$[k]=X),X}function f(y){let P=[],z=[],k=[];for(let Y=0;Y<t;Y++)P[Y]=0,z[Y]=0,k[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:k,object:y,attributes:{},index:null}}function p(y,P,z,k){let Y=r.attributes,$=P.attributes,X=0,ne=z.getAttributes();for(let H in ne)if(ne[H].location>=0){let me=Y[H],Se=$[H];if(Se===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(Se=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(Se=y.instanceColor)),me===void 0||me.attribute!==Se||Se&&me.data!==Se.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function x(y,P,z,k){let Y={},$=P.attributes,X=0,ne=z.getAttributes();for(let H in ne)if(ne[H].location>=0){let me=$[H];me===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(me=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(me=y.instanceColor));let Se={};Se.attribute=me,me&&me.data&&(Se.data=me.data),Y[H]=Se,X++}r.attributes=Y,r.attributesNum=X,r.index=k}function v(){let y=r.newAttributes;for(let P=0,z=y.length;P<z;P++)y[P]=0}function m(y){d(y,0)}function d(y,P){let z=r.newAttributes,k=r.enabledAttributes,Y=r.attributeDivisors;z[y]=1,k[y]===0&&(i.enableVertexAttribArray(y),k[y]=1),Y[y]!==P&&(i.vertexAttribDivisor(y,P),Y[y]=P)}function w(){let y=r.newAttributes,P=r.enabledAttributes;for(let z=0,k=P.length;z<k;z++)P[z]!==y[z]&&(i.disableVertexAttribArray(z),P[z]=0)}function E(y,P,z,k,Y,$,X){X===!0?i.vertexAttribIPointer(y,P,z,Y,$):i.vertexAttribPointer(y,P,z,k,Y,$)}function S(y,P,z,k){v();let Y=k.attributes,$=z.getAttributes(),X=P.defaultAttributeValues;for(let ne in $){let H=$[ne];if(H.location>=0){let oe=Y[ne];if(oe===void 0&&(ne==="instanceMatrix"&&y.instanceMatrix&&(oe=y.instanceMatrix),ne==="instanceColor"&&y.instanceColor&&(oe=y.instanceColor)),oe!==void 0){let me=oe.normalized,Se=oe.itemSize,Ge=e.get(oe);if(Ge===void 0)continue;let We=Ge.buffer,Ue=Ge.type,Ze=Ge.bytesPerElement,q=Ue===i.INT||Ue===i.UNSIGNED_INT||oe.gpuType===Kr;if(oe.isInterleavedBufferAttribute){let K=oe.data,xe=K.stride,Pe=oe.offset;if(K.isInstancedInterleavedBuffer){for(let Ee=0;Ee<H.locationSize;Ee++)d(H.location+Ee,K.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ee=0;Ee<H.locationSize;Ee++)m(H.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Ee=0;Ee<H.locationSize;Ee++)E(H.location+Ee,Se/H.locationSize,Ue,me,xe*Ze,(Pe+Se/H.locationSize*Ee)*Ze,q)}else{if(oe.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)d(H.location+K,oe.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let K=0;K<H.locationSize;K++)m(H.location+K);i.bindBuffer(i.ARRAY_BUFFER,We);for(let K=0;K<H.locationSize;K++)E(H.location+K,Se/H.locationSize,Ue,me,Se*Ze,Se/H.locationSize*K*Ze,q)}}else if(X!==void 0){let me=X[ne];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(H.location,me);break;case 3:i.vertexAttrib3fv(H.location,me);break;case 4:i.vertexAttrib4fv(H.location,me);break;default:i.vertexAttrib1fv(H.location,me)}}}}w()}function C(){O();for(let y in n){let P=n[y];for(let z in P){let k=P[z];for(let Y in k)h(k[Y].object),delete k[Y];delete P[z]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let P=n[y.id];for(let z in P){let k=P[z];for(let Y in k)h(k[Y].object),delete k[Y];delete P[z]}delete n[y.id]}function L(y){for(let P in n){let z=n[P];if(z[y.id]===void 0)continue;let k=z[y.id];for(let Y in k)h(k[Y].object),delete k[Y];delete z[y.id]}}function O(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function Uf(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];t.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)a(l[x],h[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*f[v];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Nf(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==$t&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let O=L===qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==an&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==un&&!O)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:C,maxSamples:R}}function Ff(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ln,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let w=r?0:n,E=w*4,S=d.clippingState||null;c.value=S,S=h(x,f,E,p);for(let C=0;C!==E;++C)S[C]=t[C];d.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,x!==!0||m===null){let d=p+v*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let E=0,S=p;E!==v;++E,S+=4)a.copy(u[E]).applyMatrix4(w,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Of(i){let e=new WeakMap;function t(a,o){return o===Zr?a.mapping=ri:o===$r&&(a.mapping=ai),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Zr||o===$r)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new gr(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ji=4,gc=[.125,.215,.35,.446,.526,.582],ui=20,Go=new Rs,_c=new Xe,Wo=null,Xo=0,qo=0,Yo=!1,hi=(1+Math.sqrt(5))/2,$i=1/hi,xc=[new U(-hi,$i,0),new U(hi,$i,0),new U(-$i,0,hi),new U($i,0,hi),new U(0,hi,-$i),new U(0,hi,$i),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Bf=new U,Qi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Bf}=r;Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wo,Xo,qo),this._renderer.xr.enabled=Yo,e.scissorTest=!1,La(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ri||e.mapping===ai?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:qi,format:$t,colorSpace:ti,depthBuffer:!1},s=vc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zf(r)),this._blurMaterial=Hf(r,e,t)}return s}_compileMaterial(e){let t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Go)}_sceneToCubeUV(e,t,n,s,r){let c=new wt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(_c),u.toneMapping=An,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Hn({name:"PMREM.Background",side:Mt,depthWrite:!1,depthTest:!1}),m=new mt(new Vn,v),d=!1,w=e.background;w?w.isColor&&(v.color.copy(w),e.background=null,d=!0):(v.color.copy(_c),d=!0);for(let E=0;E<6;E++){let S=E%3;S===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):S===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));let C=this._cubeSize;La(s,S*C,E>2?C:0,C,C),u.setRenderTarget(s),d&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ri||e.mapping===ai;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new mt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;La(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Go)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=xc[(s-r-1)%xc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new mt(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ui-1),v=r/x,m=isFinite(r)?1+Math.floor(h*v):ui;m>ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ui}`);let d=[],w=0;for(let L=0;L<ui;++L){let O=L/v,M=Math.exp(-O*O/2);d.push(M),L===0?w+=M:L<m&&(w+=2*M)}for(let L=0;L<d.length;L++)d[L]=d[L]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:E}=this;f.dTheta.value=x,f.mipInt.value=E-n;let S=this._sizeLods[s],C=3*S*(s>E-Ji?s-E+Ji:0),R=4*(this._cubeSize-S);La(t,C,R,3*S,2*S),c.setRenderTarget(t),c.render(u,Go)}};function zf(i){let e=[],t=[],n=[],s=i,r=i-Ji+1+gc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Ji?c=gc[a-i+Ji-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,v=3,m=2,d=1,w=new Float32Array(v*x*p),E=new Float32Array(m*x*p),S=new Float32Array(d*x*p);for(let R=0;R<p;R++){let L=R%3*2/3-1,O=R>2?0:-1,M=[L,O,0,L+2/3,O,0,L+2/3,O+1,0,L,O,0,L+2/3,O+1,0,L,O+1,0];w.set(M,v*x*R),E.set(f,m*x*R);let y=[R,R,R,R,R,R];S.set(y,d*x*R)}let C=new Ht;C.setAttribute("position",new yt(w,v)),C.setAttribute("uv",new yt(E,m)),C.setAttribute("faceIndex",new yt(S,d)),e.push(C),s>Ji&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vc(i,e,t){let n=new cn(i,e,t);return n.texture.mapping=Ps,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function La(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Hf(i,e,t){let n=new Float32Array(ui),s=new U(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:il(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function yc(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Mc(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function il(){return`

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
	`}function Vf(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Zr||c===$r,h=c===ri||c===ai;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Qi(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Qi(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function kf(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ui("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Gf(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(u){let f=[],p=u.index,x=u.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let E=0,S=w.length;E<S;E+=3){let C=w[E+0],R=w[E+1],L=w[E+2];f.push(C,R,R,L,L,C)}}else if(x!==void 0){let w=x.array;v=x.version;for(let E=0,S=w.length/3-1;E<S;E+=3){let C=E+0,R=E+1,L=E+2;f.push(C,R,R,L,L,C)}}else return;let m=new(Oo(f)?vs:xs)(f,1);m.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Wf(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function l(f,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,f*a,x),t.update(p,n,x))}function h(f,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];t.update(m,n,1)}function u(f,p,x,v){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,x);let d=0;for(let w=0;w<x;w++)d+=p[w]*v[w];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Xf(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qf(i,e,t){let n=new WeakMap,s=new dt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let M=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],E=0;p===!0&&(E=1),x===!0&&(E=2),v===!0&&(E=3);let S=o.attributes.position.count*E,C=1;S>e.maxTextureSize&&(C=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let R=new Float32Array(S*C*4*u),L=new gs(R,S,C,u);L.type=un,L.needsUpdate=!0;let O=E*4;for(let y=0;y<u;y++){let P=m[y],z=d[y],k=w[y],Y=S*C*4*y;for(let $=0;$<P.count;$++){let X=$*O;p===!0&&(s.fromBufferAttribute(P,$),R[Y+X+0]=s.x,R[Y+X+1]=s.y,R[Y+X+2]=s.z,R[Y+X+3]=0),x===!0&&(s.fromBufferAttribute(z,$),R[Y+X+4]=s.x,R[Y+X+5]=s.y,R[Y+X+6]=s.z,R[Y+X+7]=0),v===!0&&(s.fromBufferAttribute(k,$),R[Y+X+8]=s.x,R[Y+X+9]=s.y,R[Y+X+10]=s.z,R[Y+X+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new Re(S,C)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Yf(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Hc=new Dt,Sc=new Ss(1,1),Vc=new gs,kc=new pr,Gc=new Ms,bc=[],Ec=[],Tc=new Float32Array(16),wc=new Float32Array(9),Ac=new Float32Array(4);function ji(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bc[s];if(r===void 0&&(r=new Float32Array(s),bc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Na(i,e){let t=Ec[e];t===void 0&&(t=new Int32Array(e),Ec[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $f(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),xt(t,e)}}function Jf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),xt(t,e)}}function Kf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),xt(t,e)}}function Qf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;Ac.set(n),i.uniformMatrix2fv(this.addr,!1,Ac),xt(t,n)}}function jf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;wc.set(n),i.uniformMatrix3fv(this.addr,!1,wc),xt(t,n)}}function ep(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;Tc.set(n),i.uniformMatrix4fv(this.addr,!1,Tc),xt(t,n)}}function tp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),xt(t,e)}}function ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),xt(t,e)}}function sp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),xt(t,e)}}function rp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ap(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),xt(t,e)}}function op(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),xt(t,e)}}function lp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),xt(t,e)}}function cp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sc.compareFunction=Uo,r=Sc):r=Hc,t.setTexture2D(e||r,s)}function hp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kc,s)}function up(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Gc,s)}function dp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vc,s)}function fp(i){switch(i){case 5126:return Zf;case 35664:return $f;case 35665:return Jf;case 35666:return Kf;case 35674:return Qf;case 35675:return jf;case 35676:return ep;case 5124:case 35670:return tp;case 35667:case 35671:return np;case 35668:case 35672:return ip;case 35669:case 35673:return sp;case 5125:return rp;case 36294:return ap;case 36295:return op;case 36296:return lp;case 35678:case 36198:case 36298:case 36306:case 35682:return cp;case 35679:case 36299:case 36307:return hp;case 35680:case 36300:case 36308:case 36293:return up;case 36289:case 36303:case 36311:case 36292:return dp}}function pp(i,e){i.uniform1fv(this.addr,e)}function mp(i,e){let t=ji(e,this.size,2);i.uniform2fv(this.addr,t)}function gp(i,e){let t=ji(e,this.size,3);i.uniform3fv(this.addr,t)}function _p(i,e){let t=ji(e,this.size,4);i.uniform4fv(this.addr,t)}function xp(i,e){let t=ji(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function vp(i,e){let t=ji(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yp(i,e){let t=ji(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Mp(i,e){i.uniform1iv(this.addr,e)}function Sp(i,e){i.uniform2iv(this.addr,e)}function bp(i,e){i.uniform3iv(this.addr,e)}function Ep(i,e){i.uniform4iv(this.addr,e)}function Tp(i,e){i.uniform1uiv(this.addr,e)}function wp(i,e){i.uniform2uiv(this.addr,e)}function Ap(i,e){i.uniform3uiv(this.addr,e)}function Rp(i,e){i.uniform4uiv(this.addr,e)}function Cp(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Hc,r[a])}function Ip(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kc,r[a])}function Pp(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Gc,r[a])}function Lp(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Vc,r[a])}function Dp(i){switch(i){case 5126:return pp;case 35664:return mp;case 35665:return gp;case 35666:return _p;case 35674:return xp;case 35675:return vp;case 35676:return yp;case 5124:case 35670:return Mp;case 35667:case 35671:return Sp;case 35668:case 35672:return bp;case 35669:case 35673:return Ep;case 5125:return Tp;case 36294:return wp;case 36295:return Ap;case 36296:return Rp;case 35678:case 36198:case 36298:case 36306:case 35682:return Cp;case 35679:case 36299:case 36307:return Ip;case 35680:case 36300:case 36308:case 36293:return Pp;case 36289:case 36303:case 36311:case 36292:return Lp}}var $o=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fp(t.type)}},Jo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dp(t.type)}},Ko=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Zo=/(\w+)(\])?(\[|\.)?/g;function Rc(i,e){i.seq.push(e),i.map[e.id]=e}function Up(i,e,t){let n=i.name,s=n.length;for(Zo.lastIndex=0;;){let r=Zo.exec(n),a=Zo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Rc(t,l===void 0?new $o(o,i,e):new Jo(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ko(o),Rc(t,u)),t=u}}}var Ki=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Up(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Cc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Np=37297,Fp=0;function Op(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ic=new Ve;function Bp(i){Je._getMatrix(Ic,Je.workingColorSpace,i);let e=`mat3( ${Ic.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case fs:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Pc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Op(i.getShaderSource(e),o)}else return r}function zp(i,e){let t=Bp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Hp(i,e){let t;switch(e){case Zl:t="Linear";break;case $l:t="Reinhard";break;case Jl:t="Cineon";break;case Kl:t="ACESFilmic";break;case jl:t="AgX";break;case Yr:t="Neutral";break;case Ql:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Da=new U;function Vp(){Je.getLuminanceCoefficients(Da);let i=Da.x.toFixed(4),e=Da.y.toFixed(4),t=Da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function Gp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Bs(i){return i!==""}function Lc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Xp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(i){return i.replace(Xp,Yp)}var qp=new Map;function Yp(i,e){let t=ke[e];if(t===void 0){let n=qp.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qo(t)}var Zp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uc(i){return i.replace(Zp,$p)}function $p(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nc(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Jp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Or?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hn&&(e="SHADOWMAP_TYPE_VSM"),e}function Kp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ri:case ai:e="ENVMAP_TYPE_CUBE";break;case Ps:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qp(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ai&&(e="ENVMAP_MODE_REFRACTION"),e}function jp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bo:e="ENVMAP_BLENDING_MULTIPLY";break;case ql:e="ENVMAP_BLENDING_MIX";break;case Yl:e="ENVMAP_BLENDING_ADD";break}return e}function em(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tm(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Jp(t),l=Kp(t),h=Qp(t),u=jp(t),f=em(t),p=kp(t),x=Gp(r),v=s.createProgram(),m,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Bs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Bs).join(`
`),d.length>0&&(d+=`
`)):(m=[Nc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),d=[Nc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?ke.tonemapping_pars_fragment:"",t.toneMapping!==An?Hp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,zp("linearToOutputTexel",t.outputColorSpace),Vp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bs).join(`
`)),a=Qo(a),a=Lc(a,t),a=Dc(a,t),o=Qo(o),o=Lc(o,t),o=Dc(o,t),a=Uc(a),o=Uc(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===No?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===No?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let E=w+m+a,S=w+d+o,C=Cc(s,s.VERTEX_SHADER,E),R=Cc(s,s.FRAGMENT_SHADER,S);s.attachShader(v,C),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(P){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(v)||"",k=s.getShaderInfoLog(C)||"",Y=s.getShaderInfoLog(R)||"",$=z.trim(),X=k.trim(),ne=Y.trim(),H=!0,oe=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,R);else{let me=Pc(s,C,"vertex"),Se=Pc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+$+`
`+me+`
`+Se)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(X===""||ne==="")&&(oe=!1);oe&&(P.diagnostics={runnable:H,programLog:$,vertexShader:{log:X,prefix:m},fragmentShader:{log:ne,prefix:d}})}s.deleteShader(C),s.deleteShader(R),O=new Ki(s,v),M=Wp(s,v)}let O;this.getUniforms=function(){return O===void 0&&L(this),O};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Np)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fp++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=R,this}var nm=0,jo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new el(e),t.set(e,n)),n}},el=class{constructor(e){this.id=nm++,this.code=e,this.usedTimes=0}};function im(i,e,t,n,s,r,a){let o=new Oi,c=new jo,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,P,z,k){let Y=z.fog,$=k.geometry,X=M.isMeshStandardMaterial?z.environment:null,ne=(M.isMeshStandardMaterial?t:e).get(M.envMap||X),H=ne&&ne.mapping===Ps?ne.image.height:null,oe=x[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let me=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Se=me!==void 0?me.length:0,Ge=0;$.morphAttributes.position!==void 0&&(Ge=1),$.morphAttributes.normal!==void 0&&(Ge=2),$.morphAttributes.color!==void 0&&(Ge=3);let We,Ue,Ze,q;if(oe){let $e=dn[oe];We=$e.vertexShader,Ue=$e.fragmentShader}else We=M.vertexShader,Ue=M.fragmentShader,c.update(M),Ze=c.getVertexShaderID(M),q=c.getFragmentShaderID(M);let K=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Pe=k.isInstancedMesh===!0,Ee=k.isBatchedMesh===!0,Ye=!!M.map,et=!!M.matcap,T=!!ne,Fe=!!M.aoMap,Oe=!!M.lightMap,Le=!!M.bumpMap,ce=!!M.normalMap,tt=!!M.displacementMap,ye=!!M.emissiveMap,He=!!M.metalnessMap,ft=!!M.roughnessMap,at=M.anisotropy>0,b=M.clearcoat>0,_=M.dispersion>0,B=M.iridescence>0,G=M.sheen>0,J=M.transmission>0,V=at&&!!M.anisotropyMap,Te=b&&!!M.clearcoatMap,se=b&&!!M.clearcoatNormalMap,ve=b&&!!M.clearcoatRoughnessMap,be=B&&!!M.iridescenceMap,ee=B&&!!M.iridescenceThicknessMap,de=G&&!!M.sheenColorMap,Ae=G&&!!M.sheenRoughnessMap,Me=!!M.specularMap,he=!!M.specularColorMap,Be=!!M.specularIntensityMap,I=J&&!!M.transmissionMap,te=J&&!!M.thicknessMap,re=!!M.gradientMap,_e=!!M.alphaMap,j=M.alphaTest>0,Z=!!M.alphaHash,ge=!!M.extensions,ze=An;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ze=i.toneMapping);let nt={shaderID:oe,shaderType:M.type,shaderName:M.name,vertexShader:We,fragmentShader:Ue,defines:M.defines,customVertexShaderID:Ze,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ee,batchingColor:Ee&&k._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&k.instanceColor!==null,instancingMorph:Pe&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ti,alphaToCoverage:!!M.alphaToCoverage,map:Ye,matcap:et,envMap:T,envMapMode:T&&ne.mapping,envMapCubeUVHeight:H,aoMap:Fe,lightMap:Oe,bumpMap:Le,normalMap:ce,displacementMap:f&&tt,emissiveMap:ye,normalMapObjectSpace:ce&&M.normalMapType===ic,normalMapTangentSpace:ce&&M.normalMapType===Do,metalnessMap:He,roughnessMap:ft,anisotropy:at,anisotropyMap:V,clearcoat:b,clearcoatMap:Te,clearcoatNormalMap:se,clearcoatRoughnessMap:ve,dispersion:_,iridescence:B,iridescenceMap:be,iridescenceThicknessMap:ee,sheen:G,sheenColorMap:de,sheenRoughnessMap:Ae,specularMap:Me,specularColorMap:he,specularIntensityMap:Be,transmission:J,transmissionMap:I,thicknessMap:te,gradientMap:re,opaque:M.transparent===!1&&M.blending===Qn&&M.alphaToCoverage===!1,alphaMap:_e,alphaTest:j,alphaHash:Z,combine:M.combine,mapUv:Ye&&v(M.map.channel),aoMapUv:Fe&&v(M.aoMap.channel),lightMapUv:Oe&&v(M.lightMap.channel),bumpMapUv:Le&&v(M.bumpMap.channel),normalMapUv:ce&&v(M.normalMap.channel),displacementMapUv:tt&&v(M.displacementMap.channel),emissiveMapUv:ye&&v(M.emissiveMap.channel),metalnessMapUv:He&&v(M.metalnessMap.channel),roughnessMapUv:ft&&v(M.roughnessMap.channel),anisotropyMapUv:V&&v(M.anisotropyMap.channel),clearcoatMapUv:Te&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:de&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(M.sheenRoughnessMap.channel),specularMapUv:Me&&v(M.specularMap.channel),specularColorMapUv:he&&v(M.specularColorMap.channel),specularIntensityMapUv:Be&&v(M.specularIntensityMap.channel),transmissionMapUv:I&&v(M.transmissionMap.channel),thicknessMapUv:te&&v(M.thicknessMap.channel),alphaMapUv:_e&&v(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ce||at),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(Ye||_e),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:k.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ge,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:Ye&&M.map.isVideoTexture===!0&&Je.getTransfer(M.map.colorSpace)===st,decodeVideoTextureEmissive:ye&&M.emissiveMap.isVideoTexture===!0&&Je.getTransfer(M.emissiveMap.colorSpace)===st,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Zt,flipSided:M.side===Mt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ge&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&M.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function d(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)y.push(P),y.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(w(y,M),E(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function w(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function E(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function S(M){let y=x[M.type],P;if(y){let z=dn[y];P=pc.clone(z.uniforms)}else P=M.uniforms;return P}function C(M,y){let P;for(let z=0,k=h.length;z<k;z++){let Y=h[z];if(Y.cacheKey===y){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new tm(i,y,M,r),h.push(P)),P}function R(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function L(M){c.remove(M)}function O(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:C,releaseProgram:R,releaseShaderCache:L,programs:h,dispose:O}}function sm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Fc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Oc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,p,x,v,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=v,d.group=m),e++,d}function o(u,f,p,x,v,m){let d=a(u,f,p,x,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(u,f,p,x,v,m){let d=a(u,f,p,x,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||rm),n.length>1&&n.sort(f||Fc),s.length>1&&s.sort(f||Fc)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function am(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Oc,i.set(n,[a])):s>=r.length?(a=new Oc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function om(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Xe};break;case"SpotLight":t={position:new U,direction:new U,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function lm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cm=0;function hm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function um(i){let e=new om,t=lm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new ut,a=new ut;function o(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,x=0,v=0,m=0,d=0,w=0,E=0,S=0,C=0,R=0,L=0;l.sort(hm);for(let M=0,y=l.length;M<y;M++){let P=l[M],z=P.color,k=P.intensity,Y=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*k,u+=z.g*k,f+=z.b*k;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],k);L++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,H=t.get(P);H.shadowIntensity=ne.intensity,H.shadowBias=ne.bias,H.shadowNormalBias=ne.normalBias,H.shadowRadius=ne.radius,H.shadowMapSize=ne.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=P.shadow.matrix,w++}n.directional[p]=X,p++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(z).multiplyScalar(k),X.distance=Y,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[v]=X;let ne=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,ne.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[v]=ne.matrix,P.castShadow){let H=t.get(P);H.shadowIntensity=ne.intensity,H.shadowBias=ne.bias,H.shadowNormalBias=ne.normalBias,H.shadowRadius=ne.radius,H.shadowMapSize=ne.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=$,S++}v++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(z).multiplyScalar(k),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=X,m++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let ne=P.shadow,H=t.get(P);H.shadowIntensity=ne.intensity,H.shadowBias=ne.bias,H.shadowNormalBias=ne.normalBias,H.shadowRadius=ne.radius,H.shadowMapSize=ne.mapSize,H.shadowCameraNear=ne.camera.near,H.shadowCameraFar=ne.camera.far,n.pointShadow[x]=H,n.pointShadowMap[x]=$,n.pointShadowMatrix[x]=P.shadow.matrix,E++}n.point[x]=X,x++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(k),X.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[d]=X,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let O=n.hash;(O.directionalLength!==p||O.pointLength!==x||O.spotLength!==v||O.rectAreaLength!==m||O.hemiLength!==d||O.numDirectionalShadows!==w||O.numPointShadows!==E||O.numSpotShadows!==S||O.numSpotMaps!==C||O.numLightProbes!==L)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=S+C-R,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=L,O.directionalLength=p,O.pointLength=x,O.spotLength=v,O.rectAreaLength=m,O.hemiLength=d,O.numDirectionalShadows=w,O.numPointShadows=E,O.numSpotShadows=S,O.numSpotMaps=C,O.numLightProbes=L,n.version=cm++)}function c(l,h){let u=0,f=0,p=0,x=0,v=0,m=h.matrixWorldInverse;for(let d=0,w=l.length;d<w;d++){let E=l[d];if(E.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(E.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let S=n.hemi[v];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Bc(i){let e=new um(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function dm(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Bc(i),e.set(s,[o])):r>=a.length?(o=new Bc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var fm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function mm(i,e,t){let n=new ki,s=new Re,r=new Re,a=new dt,o=new Er({depthPacking:nc}),c=new Tr,l={},h=t.maxTextureSize,u={[Xt]:Mt,[Mt]:Xt,[Zt]:Zt},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:fm,fragmentShader:pm}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ht;x.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new mt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let d=this.type;this.render=function(R,L,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(wn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=d!==hn&&this.type===hn,Y=d===hn&&this.type!==hn;for(let $=0,X=R.length;$<X;$++){let ne=R[$],H=ne.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let oe=H.getFrameExtents();if(s.multiply(oe),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,H.mapSize.y=r.y)),H.map===null||k===!0||Y===!0){let Se=this.type!==hn?{minFilter:qt,magFilter:qt}:{};H.map!==null&&H.map.dispose(),H.map=new cn(s.x,s.y,Se),H.map.texture.name=ne.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let me=H.getViewportCount();for(let Se=0;Se<me;Se++){let Ge=H.getViewport(Se);a.set(r.x*Ge.x,r.y*Ge.y,r.x*Ge.z,r.y*Ge.w),z.viewport(a),H.updateMatrices(ne,Se),n=H.getFrustum(),S(L,O,H.camera,ne,this.type)}H.isPointLightShadow!==!0&&this.type===hn&&w(H,O),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,P)};function w(R,L){let O=e.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new cn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(L,null,O,f,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(L,null,O,p,v,null)}function E(R,L,O,M){let y=null,P=O.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)y=P;else if(y=O.isPointLight===!0?c:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let z=y.uuid,k=L.uuid,Y=l[z];Y===void 0&&(Y={},l[z]=Y);let $=Y[k];$===void 0&&($=y.clone(),Y[k]=$,L.addEventListener("dispose",C)),y=$}if(y.visible=L.visible,y.wireframe=L.wireframe,M===hn?y.side=L.shadowSide!==null?L.shadowSide:L.side:y.side=L.shadowSide!==null?L.shadowSide:u[L.side],y.alphaMap=L.alphaMap,y.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,y.map=L.map,y.clipShadows=L.clipShadows,y.clippingPlanes=L.clippingPlanes,y.clipIntersection=L.clipIntersection,y.displacementMap=L.displacementMap,y.displacementScale=L.displacementScale,y.displacementBias=L.displacementBias,y.wireframeLinewidth=L.wireframeLinewidth,y.linewidth=L.linewidth,O.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let z=i.properties.get(y);z.light=O}return y}function S(R,L,O,M,y){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===hn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,R.matrixWorld);let k=e.update(R),Y=R.material;if(Array.isArray(Y)){let $=k.groups;for(let X=0,ne=$.length;X<ne;X++){let H=$[X],oe=Y[H.materialIndex];if(oe&&oe.visible){let me=E(R,oe,M,y);R.onBeforeShadow(i,R,L,O,k,me,H),i.renderBufferDirect(O,null,k,me,R,H),R.onAfterShadow(i,R,L,O,k,me,H)}}}else if(Y.visible){let $=E(R,Y,M,y);R.onBeforeShadow(i,R,L,O,k,$,null),i.renderBufferDirect(O,null,k,$,R,null),R.onAfterShadow(i,R,L,O,k,$,null)}}let z=R.children;for(let k=0,Y=z.length;k<Y;k++)S(z[k],L,O,M,y)}function C(R){R.target.removeEventListener("dispose",C);for(let O in l){let M=l[O],y=R.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var gm={[Hr]:Vr,[kr]:Xr,[Gr]:qr,[jn]:Wr,[Vr]:Hr,[Xr]:kr,[qr]:Gr,[Wr]:jn};function _m(i,e){function t(){let I=!1,te=new dt,re=null,_e=new dt(0,0,0,0);return{setMask:function(j){re!==j&&!I&&(i.colorMask(j,j,j,j),re=j)},setLocked:function(j){I=j},setClear:function(j,Z,ge,ze,nt){nt===!0&&(j*=ze,Z*=ze,ge*=ze),te.set(j,Z,ge,ze),_e.equals(te)===!1&&(i.clearColor(j,Z,ge,ze),_e.copy(te))},reset:function(){I=!1,re=null,_e.set(-1,0,0,0)}}}function n(){let I=!1,te=!1,re=null,_e=null,j=null;return{setReversed:function(Z){if(te!==Z){let ge=e.get("EXT_clip_control");Z?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),te=Z;let ze=j;j=null,this.setClear(ze)}},getReversed:function(){return te},setTest:function(Z){Z?K(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(Z){re!==Z&&!I&&(i.depthMask(Z),re=Z)},setFunc:function(Z){if(te&&(Z=gm[Z]),_e!==Z){switch(Z){case Hr:i.depthFunc(i.NEVER);break;case Vr:i.depthFunc(i.ALWAYS);break;case kr:i.depthFunc(i.LESS);break;case jn:i.depthFunc(i.LEQUAL);break;case Gr:i.depthFunc(i.EQUAL);break;case Wr:i.depthFunc(i.GEQUAL);break;case Xr:i.depthFunc(i.GREATER);break;case qr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Z}},setLocked:function(Z){I=Z},setClear:function(Z){j!==Z&&(te&&(Z=1-Z),i.clearDepth(Z),j=Z)},reset:function(){I=!1,re=null,_e=null,j=null,te=!1}}}function s(){let I=!1,te=null,re=null,_e=null,j=null,Z=null,ge=null,ze=null,nt=null;return{setTest:function($e){I||($e?K(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function($e){te!==$e&&!I&&(i.stencilMask($e),te=$e)},setFunc:function($e,St,gt){(re!==$e||_e!==St||j!==gt)&&(i.stencilFunc($e,St,gt),re=$e,_e=St,j=gt)},setOp:function($e,St,gt){(Z!==$e||ge!==St||ze!==gt)&&(i.stencilOp($e,St,gt),Z=$e,ge=St,ze=gt)},setLocked:function($e){I=$e},setClear:function($e){nt!==$e&&(i.clearStencil($e),nt=$e)},reset:function(){I=!1,te=null,re=null,_e=null,j=null,Z=null,ge=null,ze=null,nt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],x=null,v=!1,m=null,d=null,w=null,E=null,S=null,C=null,R=null,L=new Xe(0,0,0),O=0,M=!1,y=null,P=null,z=null,k=null,Y=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ne=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=ne>=1):H.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=ne>=2);let oe=null,me={},Se=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),We=new dt().fromArray(Se),Ue=new dt().fromArray(Ge);function Ze(I,te,re,_e){let j=new Uint8Array(4),Z=i.createTexture();i.bindTexture(I,Z),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<re;ge++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(te+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return Z}let q={};q[i.TEXTURE_2D]=Ze(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(jn),Le(!1),ce(vo),K(i.CULL_FACE),Fe(wn);function K(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function xe(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Pe(I,te){return u[I]!==te?(i.bindFramebuffer(I,te),u[I]=te,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=te),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Ee(I,te){let re=p,_e=!1;if(I){re=f.get(te),re===void 0&&(re=[],f.set(te,re));let j=I.textures;if(re.length!==j.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,ge=j.length;Z<ge;Z++)re[Z]=i.COLOR_ATTACHMENT0+Z;re.length=j.length,_e=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,_e=!0);_e&&i.drawBuffers(re)}function Ye(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let et={[On]:i.FUNC_ADD,[Il]:i.FUNC_SUBTRACT,[Pl]:i.FUNC_REVERSE_SUBTRACT};et[Ll]=i.MIN,et[Dl]=i.MAX;let T={[Ul]:i.ZERO,[zr]:i.ONE,[Nl]:i.SRC_COLOR,[lr]:i.SRC_ALPHA,[Vl]:i.SRC_ALPHA_SATURATE,[zl]:i.DST_COLOR,[Ol]:i.DST_ALPHA,[Fl]:i.ONE_MINUS_SRC_COLOR,[Pi]:i.ONE_MINUS_SRC_ALPHA,[Hl]:i.ONE_MINUS_DST_COLOR,[Bl]:i.ONE_MINUS_DST_ALPHA,[kl]:i.CONSTANT_COLOR,[Gl]:i.ONE_MINUS_CONSTANT_COLOR,[Wl]:i.CONSTANT_ALPHA,[Xl]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(I,te,re,_e,j,Z,ge,ze,nt,$e){if(I===wn){v===!0&&(xe(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),I!==Br){if(I!==m||$e!==M){if((d!==On||S!==On)&&(i.blendEquation(i.FUNC_ADD),d=On,S=On),$e)switch(I){case Qn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Is:i.blendFunc(i.ONE,i.ONE);break;case Mo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case So:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case So:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}w=null,E=null,C=null,R=null,L.set(0,0,0),O=0,m=I,M=$e}return}j=j||te,Z=Z||re,ge=ge||_e,(te!==d||j!==S)&&(i.blendEquationSeparate(et[te],et[j]),d=te,S=j),(re!==w||_e!==E||Z!==C||ge!==R)&&(i.blendFuncSeparate(T[re],T[_e],T[Z],T[ge]),w=re,E=_e,C=Z,R=ge),(ze.equals(L)===!1||nt!==O)&&(i.blendColor(ze.r,ze.g,ze.b,nt),L.copy(ze),O=nt),m=I,M=!1}function Oe(I,te){I.side===Zt?xe(i.CULL_FACE):K(i.CULL_FACE);let re=I.side===Mt;te&&(re=!re),Le(re),I.blending===Qn&&I.transparent===!1?Fe(wn):Fe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let _e=I.stencilWrite;o.setTest(_e),_e&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ye(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(I){y!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),y=I)}function ce(I){I!==Rl?(K(i.CULL_FACE),I!==P&&(I===vo?i.cullFace(i.BACK):I===Cl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),P=I}function tt(I){I!==z&&(X&&i.lineWidth(I),z=I)}function ye(I,te,re){I?(K(i.POLYGON_OFFSET_FILL),(k!==te||Y!==re)&&(i.polygonOffset(te,re),k=te,Y=re)):xe(i.POLYGON_OFFSET_FILL)}function He(I){I?K(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function ft(I){I===void 0&&(I=i.TEXTURE0+$-1),oe!==I&&(i.activeTexture(I),oe=I)}function at(I,te,re){re===void 0&&(oe===null?re=i.TEXTURE0+$-1:re=oe);let _e=me[re];_e===void 0&&(_e={type:void 0,texture:void 0},me[re]=_e),(_e.type!==I||_e.texture!==te)&&(oe!==re&&(i.activeTexture(re),oe=re),i.bindTexture(I,te||q[I]),_e.type=I,_e.texture=te)}function b(){let I=me[oe];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function G(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function V(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ve(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ee(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function de(I){We.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),We.copy(I))}function Ae(I){Ue.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Ue.copy(I))}function Me(I,te){let re=l.get(te);re===void 0&&(re=new WeakMap,l.set(te,re));let _e=re.get(I);_e===void 0&&(_e=i.getUniformBlockIndex(te,I.name),re.set(I,_e))}function he(I,te){let _e=l.get(te).get(I);c.get(te)!==_e&&(i.uniformBlockBinding(te,_e,I.__bindingPointIndex),c.set(te,_e))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},oe=null,me={},u={},f=new WeakMap,p=[],x=null,v=!1,m=null,d=null,w=null,E=null,S=null,C=null,R=null,L=new Xe(0,0,0),O=0,M=!1,y=null,P=null,z=null,k=null,Y=null,We.set(0,0,i.canvas.width,i.canvas.height),Ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:xe,bindFramebuffer:Pe,drawBuffers:Ee,useProgram:Ye,setBlending:Fe,setMaterial:Oe,setFlipSided:Le,setCullFace:ce,setLineWidth:tt,setPolygonOffset:ye,setScissorTest:He,activeTexture:ft,bindTexture:at,unbindTexture:b,compressedTexImage2D:_,compressedTexImage3D:B,texImage2D:be,texImage3D:ee,updateUBOMapping:Me,uniformBlockBinding:he,texStorage2D:se,texStorage3D:ve,texSubImage2D:G,texSubImage3D:J,compressedTexSubImage2D:V,compressedTexSubImage3D:Te,scissor:de,viewport:Ae,reset:Be}}function xm(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Re,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(b,_){return p?new OffscreenCanvas(b,_):ms("canvas")}function v(b,_,B){let G=1,J=at(b);if((J.width>B||J.height>B)&&(G=B/Math.max(J.width,J.height)),G<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let V=Math.floor(G*J.width),Te=Math.floor(G*J.height);u===void 0&&(u=x(V,Te));let se=_?x(V,Te):u;return se.width=V,se.height=Te,se.getContext("2d").drawImage(b,0,0,V,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+V+"x"+Te+")."),se}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),b;return b}function m(b){return b.generateMipmaps}function d(b){i.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(b,_,B,G,J=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let V=_;if(_===i.RED&&(B===i.FLOAT&&(V=i.R32F),B===i.HALF_FLOAT&&(V=i.R16F),B===i.UNSIGNED_BYTE&&(V=i.R8)),_===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(V=i.R8UI),B===i.UNSIGNED_SHORT&&(V=i.R16UI),B===i.UNSIGNED_INT&&(V=i.R32UI),B===i.BYTE&&(V=i.R8I),B===i.SHORT&&(V=i.R16I),B===i.INT&&(V=i.R32I)),_===i.RG&&(B===i.FLOAT&&(V=i.RG32F),B===i.HALF_FLOAT&&(V=i.RG16F),B===i.UNSIGNED_BYTE&&(V=i.RG8)),_===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(V=i.RG8UI),B===i.UNSIGNED_SHORT&&(V=i.RG16UI),B===i.UNSIGNED_INT&&(V=i.RG32UI),B===i.BYTE&&(V=i.RG8I),B===i.SHORT&&(V=i.RG16I),B===i.INT&&(V=i.RG32I)),_===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(V=i.RGB8UI),B===i.UNSIGNED_SHORT&&(V=i.RGB16UI),B===i.UNSIGNED_INT&&(V=i.RGB32UI),B===i.BYTE&&(V=i.RGB8I),B===i.SHORT&&(V=i.RGB16I),B===i.INT&&(V=i.RGB32I)),_===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),B===i.UNSIGNED_INT&&(V=i.RGBA32UI),B===i.BYTE&&(V=i.RGBA8I),B===i.SHORT&&(V=i.RGBA16I),B===i.INT&&(V=i.RGBA32I)),_===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),_===i.RGBA){let Te=J?fs:Je.getTransfer(G);B===i.FLOAT&&(V=i.RGBA32F),B===i.HALF_FLOAT&&(V=i.RGBA16F),B===i.UNSIGNED_BYTE&&(V=Te===st?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function S(b,_){let B;return b?_===null||_===Xn||_===Yi?B=i.DEPTH24_STENCIL8:_===un?B=i.DEPTH32F_STENCIL8:_===Xi&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Xn||_===Yi?B=i.DEPTH_COMPONENT24:_===un?B=i.DEPTH_COMPONENT32F:_===Xi&&(B=i.DEPTH_COMPONENT16),B}function C(b,_){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==qt&&b.minFilter!==nn?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function R(b){let _=b.target;_.removeEventListener("dispose",R),O(_),_.isVideoTexture&&h.delete(_)}function L(b){let _=b.target;_.removeEventListener("dispose",L),y(_)}function O(b){let _=n.get(b);if(_.__webglInit===void 0)return;let B=b.source,G=f.get(B);if(G){let J=G[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&M(b),Object.keys(G).length===0&&f.delete(B)}n.remove(b)}function M(b){let _=n.get(b);i.deleteTexture(_.__webglTexture);let B=b.source,G=f.get(B);delete G[_.__cacheKey],a.memory.textures--}function y(b){let _=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(_.__webglFramebuffer[G]))for(let J=0;J<_.__webglFramebuffer[G].length;J++)i.deleteFramebuffer(_.__webglFramebuffer[G][J]);else i.deleteFramebuffer(_.__webglFramebuffer[G]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[G])}else{if(Array.isArray(_.__webglFramebuffer))for(let G=0;G<_.__webglFramebuffer.length;G++)i.deleteFramebuffer(_.__webglFramebuffer[G]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let G=0;G<_.__webglColorRenderbuffer.length;G++)_.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[G]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let B=b.textures;for(let G=0,J=B.length;G<J;G++){let V=n.get(B[G]);V.__webglTexture&&(i.deleteTexture(V.__webglTexture),a.memory.textures--),n.remove(B[G])}n.remove(b)}let P=0;function z(){P=0}function k(){let b=P;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),P+=1,b}function Y(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function $(b,_){let B=n.get(b);if(b.isVideoTexture&&He(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&B.__version!==b.version){let G=b.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,b,_);return}}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+_)}function X(b,_){let B=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){q(B,b,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+_)}function ne(b,_){let B=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){q(B,b,_);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+_)}function H(b,_){let B=n.get(b);if(b.version>0&&B.__version!==b.version){K(B,b,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+_)}let oe={[ei]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[cr]:i.MIRRORED_REPEAT},me={[qt]:i.NEAREST,[ec]:i.NEAREST_MIPMAP_NEAREST,[Ls]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Jr]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},Se={[sc]:i.NEVER,[hc]:i.ALWAYS,[rc]:i.LESS,[Uo]:i.LEQUAL,[ac]:i.EQUAL,[cc]:i.GEQUAL,[oc]:i.GREATER,[lc]:i.NOTEQUAL};function Ge(b,_){if(_.type===un&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===nn||_.magFilter===Jr||_.magFilter===Ls||_.magFilter===Wn||_.minFilter===nn||_.minFilter===Jr||_.minFilter===Ls||_.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,oe[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,oe[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,oe[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,me[_.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,me[_.minFilter]),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Se[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===qt||_.minFilter!==Ls&&_.minFilter!==Wn||_.type===un&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function We(b,_){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",R));let G=_.source,J=f.get(G);J===void 0&&(J={},f.set(G,J));let V=Y(_);if(V!==b.__cacheKey){J[V]===void 0&&(J[V]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[V].usedTimes++;let Te=J[b.__cacheKey];Te!==void 0&&(J[b.__cacheKey].usedTimes--,Te.usedTimes===0&&M(_)),b.__cacheKey=V,b.__webglTexture=J[V].texture}return B}function Ue(b,_,B){return Math.floor(Math.floor(b/B)/_)}function Ze(b,_,B,G){let V=b.updateRanges;if(V.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,B,G,_.data);else{V.sort((ee,de)=>ee.start-de.start);let Te=0;for(let ee=1;ee<V.length;ee++){let de=V[Te],Ae=V[ee],Me=de.start+de.count,he=Ue(Ae.start,_.width,4),Be=Ue(de.start,_.width,4);Ae.start<=Me+1&&he===Be&&Ue(Ae.start+Ae.count-1,_.width,4)===he?de.count=Math.max(de.count,Ae.start+Ae.count-de.start):(++Te,V[Te]=Ae)}V.length=Te+1;let se=i.getParameter(i.UNPACK_ROW_LENGTH),ve=i.getParameter(i.UNPACK_SKIP_PIXELS),be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ee=0,de=V.length;ee<de;ee++){let Ae=V[ee],Me=Math.floor(Ae.start/4),he=Math.ceil(Ae.count/4),Be=Me%_.width,I=Math.floor(Me/_.width),te=he,re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),t.texSubImage2D(i.TEXTURE_2D,0,Be,I,te,re,B,G,_.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function q(b,_,B){let G=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(G=i.TEXTURE_3D);let J=We(b,_),V=_.source;t.bindTexture(G,b.__webglTexture,i.TEXTURE0+B);let Te=n.get(V);if(V.version!==Te.__version||J===!0){t.activeTexture(i.TEXTURE0+B);let se=Je.getPrimaries(Je.workingColorSpace),ve=_.colorSpace===Rn?null:Je.getPrimaries(_.colorSpace),be=_.colorSpace===Rn||se===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ee=v(_.image,!1,s.maxTextureSize);ee=ft(_,ee);let de=r.convert(_.format,_.colorSpace),Ae=r.convert(_.type),Me=E(_.internalFormat,de,Ae,_.colorSpace,_.isVideoTexture);Ge(G,_);let he,Be=_.mipmaps,I=_.isVideoTexture!==!0,te=Te.__version===void 0||J===!0,re=V.dataReady,_e=C(_,ee);if(_.isDepthTexture)Me=S(_.format===Zi,_.type),te&&(I?t.texStorage2D(i.TEXTURE_2D,1,Me,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Me,ee.width,ee.height,0,de,Ae,null));else if(_.isDataTexture)if(Be.length>0){I&&te&&t.texStorage2D(i.TEXTURE_2D,_e,Me,Be[0].width,Be[0].height);for(let j=0,Z=Be.length;j<Z;j++)he=Be[j],I?re&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,he.width,he.height,de,Ae,he.data):t.texImage2D(i.TEXTURE_2D,j,Me,he.width,he.height,0,de,Ae,he.data);_.generateMipmaps=!1}else I?(te&&t.texStorage2D(i.TEXTURE_2D,_e,Me,ee.width,ee.height),re&&Ze(_,ee,de,Ae)):t.texImage2D(i.TEXTURE_2D,0,Me,ee.width,ee.height,0,de,Ae,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){I&&te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Me,Be[0].width,Be[0].height,ee.depth);for(let j=0,Z=Be.length;j<Z;j++)if(he=Be[j],_.format!==$t)if(de!==null)if(I){if(re)if(_.layerUpdates.size>0){let ge=ko(he.width,he.height,_.format,_.type);for(let ze of _.layerUpdates){let nt=he.data.subarray(ze*ge/he.data.BYTES_PER_ELEMENT,(ze+1)*ge/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,ze,he.width,he.height,1,de,nt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,he.width,he.height,ee.depth,de,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Me,he.width,he.height,ee.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,he.width,he.height,ee.depth,de,Ae,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Me,he.width,he.height,ee.depth,0,de,Ae,he.data)}else{I&&te&&t.texStorage2D(i.TEXTURE_2D,_e,Me,Be[0].width,Be[0].height);for(let j=0,Z=Be.length;j<Z;j++)he=Be[j],_.format!==$t?de!==null?I?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,he.width,he.height,de,he.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Me,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?re&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,he.width,he.height,de,Ae,he.data):t.texImage2D(i.TEXTURE_2D,j,Me,he.width,he.height,0,de,Ae,he.data)}else if(_.isDataArrayTexture)if(I){if(te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Me,ee.width,ee.height,ee.depth),re)if(_.layerUpdates.size>0){let j=ko(ee.width,ee.height,_.format,_.type);for(let Z of _.layerUpdates){let ge=ee.data.subarray(Z*j/ee.data.BYTES_PER_ELEMENT,(Z+1)*j/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ee.width,ee.height,1,de,Ae,ge)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,de,Ae,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,ee.width,ee.height,ee.depth,0,de,Ae,ee.data);else if(_.isData3DTexture)I?(te&&t.texStorage3D(i.TEXTURE_3D,_e,Me,ee.width,ee.height,ee.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,de,Ae,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Me,ee.width,ee.height,ee.depth,0,de,Ae,ee.data);else if(_.isFramebufferTexture){if(te)if(I)t.texStorage2D(i.TEXTURE_2D,_e,Me,ee.width,ee.height);else{let j=ee.width,Z=ee.height;for(let ge=0;ge<_e;ge++)t.texImage2D(i.TEXTURE_2D,ge,Me,j,Z,0,de,Ae,null),j>>=1,Z>>=1}}else if(Be.length>0){if(I&&te){let j=at(Be[0]);t.texStorage2D(i.TEXTURE_2D,_e,Me,j.width,j.height)}for(let j=0,Z=Be.length;j<Z;j++)he=Be[j],I?re&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,de,Ae,he):t.texImage2D(i.TEXTURE_2D,j,Me,de,Ae,he);_.generateMipmaps=!1}else if(I){if(te){let j=at(ee);t.texStorage2D(i.TEXTURE_2D,_e,Me,j.width,j.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Ae,ee)}else t.texImage2D(i.TEXTURE_2D,0,Me,de,Ae,ee);m(_)&&d(G),Te.__version=V.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function K(b,_,B){if(_.image.length!==6)return;let G=We(b,_),J=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+B);let V=n.get(J);if(J.version!==V.__version||G===!0){t.activeTexture(i.TEXTURE0+B);let Te=Je.getPrimaries(Je.workingColorSpace),se=_.colorSpace===Rn?null:Je.getPrimaries(_.colorSpace),ve=_.colorSpace===Rn||Te===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let be=_.isCompressedTexture||_.image[0].isCompressedTexture,ee=_.image[0]&&_.image[0].isDataTexture,de=[];for(let Z=0;Z<6;Z++)!be&&!ee?de[Z]=v(_.image[Z],!0,s.maxCubemapSize):de[Z]=ee?_.image[Z].image:_.image[Z],de[Z]=ft(_,de[Z]);let Ae=de[0],Me=r.convert(_.format,_.colorSpace),he=r.convert(_.type),Be=E(_.internalFormat,Me,he,_.colorSpace),I=_.isVideoTexture!==!0,te=V.__version===void 0||G===!0,re=J.dataReady,_e=C(_,Ae);Ge(i.TEXTURE_CUBE_MAP,_);let j;if(be){I&&te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Be,Ae.width,Ae.height);for(let Z=0;Z<6;Z++){j=de[Z].mipmaps;for(let ge=0;ge<j.length;ge++){let ze=j[ge];_.format!==$t?Me!==null?I?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,0,0,ze.width,ze.height,Me,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,Be,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,0,0,ze.width,ze.height,Me,he,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,Be,ze.width,ze.height,0,Me,he,ze.data)}}}else{if(j=_.mipmaps,I&&te){j.length>0&&_e++;let Z=at(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Be,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ee){I?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,de[Z].width,de[Z].height,Me,he,de[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Be,de[Z].width,de[Z].height,0,Me,he,de[Z].data);for(let ge=0;ge<j.length;ge++){let nt=j[ge].image[Z].image;I?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,0,0,nt.width,nt.height,Me,he,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,Be,nt.width,nt.height,0,Me,he,nt.data)}}else{I?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Me,he,de[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Be,Me,he,de[Z]);for(let ge=0;ge<j.length;ge++){let ze=j[ge];I?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,0,0,Me,he,ze.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,Be,Me,he,ze.image[Z])}}}m(_)&&d(i.TEXTURE_CUBE_MAP),V.__version=J.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function xe(b,_,B,G,J,V){let Te=r.convert(B.format,B.colorSpace),se=r.convert(B.type),ve=E(B.internalFormat,Te,se,B.colorSpace),be=n.get(_),ee=n.get(B);if(ee.__renderTarget=_,!be.__hasExternalTextures){let de=Math.max(1,_.width>>V),Ae=Math.max(1,_.height>>V);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,V,ve,de,Ae,_.depth,0,Te,se,null):t.texImage2D(J,V,ve,de,Ae,0,Te,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),ye(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,J,ee.__webglTexture,0,tt(_)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,J,ee.__webglTexture,V),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(b,_,B){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer){let G=_.depthTexture,J=G&&G.isDepthTexture?G.type:null,V=S(_.stencilBuffer,J),Te=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=tt(_);ye(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,V,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,V,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,V,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,b)}else{let G=_.textures;for(let J=0;J<G.length;J++){let V=G[J],Te=r.convert(V.format,V.colorSpace),se=r.convert(V.type),ve=E(V.internalFormat,Te,se,V.colorSpace),be=tt(_);B&&ye(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ve,_.width,_.height):ye(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ve,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ve,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(_.depthTexture);G.__renderTarget=_,(!G.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),$(_.depthTexture,0);let J=G.__webglTexture,V=tt(_);if(_.depthTexture.format===Li)ye(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(_.depthTexture.format===Zi)ye(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ye(b){let _=n.get(b),B=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let G=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),G){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,G.removeEventListener("dispose",J)};G.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=G}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let G=b.texture.mipmaps;G&&G.length>0?Ee(_.__webglFramebuffer[0],b):Ee(_.__webglFramebuffer,b)}else if(B){_.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[G]),_.__webglDepthbuffer[G]===void 0)_.__webglDepthbuffer[G]=i.createRenderbuffer(),Pe(_.__webglDepthbuffer[G],b,!1);else{let J=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=_.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,V)}}else{let G=b.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Pe(_.__webglDepthbuffer,b,!1);else{let J=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,V)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(b,_,B){let G=n.get(b);_!==void 0&&xe(G.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ye(b)}function T(b){let _=b.texture,B=n.get(b),G=n.get(_);b.addEventListener("dispose",L);let J=b.textures,V=b.isWebGLCubeRenderTarget===!0,Te=J.length>1;if(Te||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=_.version,a.memory.textures++),V){B.__webglFramebuffer=[];for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer[se]=[];for(let ve=0;ve<_.mipmaps.length;ve++)B.__webglFramebuffer[se][ve]=i.createFramebuffer()}else B.__webglFramebuffer[se]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer=[];for(let se=0;se<_.mipmaps.length;se++)B.__webglFramebuffer[se]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Te)for(let se=0,ve=J.length;se<ve;se++){let be=n.get(J[se]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&ye(b)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let se=0;se<J.length;se++){let ve=J[se];B.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[se]);let be=r.convert(ve.format,ve.colorSpace),ee=r.convert(ve.type),de=E(ve.internalFormat,be,ee,ve.colorSpace,b.isXRRenderTarget===!0),Ae=tt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,de,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,B.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(B.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(V){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,_);for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0)for(let ve=0;ve<_.mipmaps.length;ve++)xe(B.__webglFramebuffer[se][ve],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve);else xe(B.__webglFramebuffer[se],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(_)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let se=0,ve=J.length;se<ve;se++){let be=J[se],ee=n.get(be),de=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(de=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ee.__webglTexture),Ge(de,be),xe(B.__webglFramebuffer,b,be,i.COLOR_ATTACHMENT0+se,de,0),m(be)&&d(de)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(se=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,G.__webglTexture),Ge(se,_),_.mipmaps&&_.mipmaps.length>0)for(let ve=0;ve<_.mipmaps.length;ve++)xe(B.__webglFramebuffer[ve],b,_,i.COLOR_ATTACHMENT0,se,ve);else xe(B.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,se,0);m(_)&&d(se),t.unbindTexture()}b.depthBuffer&&Ye(b)}function Fe(b){let _=b.textures;for(let B=0,G=_.length;B<G;B++){let J=_[B];if(m(J)){let V=w(b),Te=n.get(J).__webglTexture;t.bindTexture(V,Te),d(V),t.unbindTexture()}}}let Oe=[],Le=[];function ce(b){if(b.samples>0){if(ye(b)===!1){let _=b.textures,B=b.width,G=b.height,J=i.COLOR_BUFFER_BIT,V=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(b),se=_.length>1;if(se)for(let be=0;be<_.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let ve=b.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let be=0;be<_.length;be++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let ee=n.get(_[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,B,G,0,0,B,G,J,i.NEAREST),c===!0&&(Oe.length=0,Le.length=0,Oe.push(i.COLOR_ATTACHMENT0+be),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Oe.push(V),Le.push(V),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let be=0;be<_.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let ee=n.get(_[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let _=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function tt(b){return Math.min(s.maxSamples,b.samples)}function ye(b){let _=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function He(b){let _=a.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function ft(b,_){let B=b.colorSpace,G=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||B!==ti&&B!==Rn&&(Je.getTransfer(B)===st?(G!==$t||J!==an)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),_}function at(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=$,this.setTexture2DArray=X,this.setTexture3D=ne,this.setTextureCube=H,this.rebindTextures=et,this.setupRenderTarget=T,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ye}function vm(i,e){function t(n,s=Rn){let r,a=Je.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===Qr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ao)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ro)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===To)return i.BYTE;if(n===wo)return i.SHORT;if(n===Xi)return i.UNSIGNED_SHORT;if(n===Kr)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===Co)return i.ALPHA;if(n===Io)return i.RGB;if(n===$t)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Po)return i.RED;if(n===ea)return i.RED_INTEGER;if(n===Lo)return i.RG;if(n===ta)return i.RG_INTEGER;if(n===na)return i.RGBA_INTEGER;if(n===Ds||n===Us||n===Ns||n===Fs)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ia||n===sa||n===ra||n===aa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oa||n===la||n===ca)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oa||n===la)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ca)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Ma||n===Sa||n===ba)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ha)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ua)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===da)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ma)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ga)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_a)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===va)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ya)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ma)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ba)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ea||n===Ta||n===wa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ea)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Aa||n===Ra||n===Ca||n===Ia)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ym=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mm=`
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

}`,tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:ym,fragmentShader:Mm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nl=class extends Sn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,x=null,v=typeof XRWebGLBinding<"u",m=new tl,d={},w=t.getContextAttributes(),E=null,S=null,C=[],R=[],L=new Re,O=null,M=new wt;M.viewport=new dt;let y=new wt;y.viewport=new dt;let P=[M,y],z=new Fr,k=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=C[q];return K===void 0&&(K=new Bi,C[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=C[q];return K===void 0&&(K=new Bi,C[q]=K),K.getGripSpace()},this.getHand=function(q){let K=C[q];return K===void 0&&(K=new Bi,C[q]=K),K.getHandSpace()};function $(q){let K=R.indexOf(q.inputSource);if(K===-1)return;let xe=C[K];xe!==void 0&&(xe.update(q.inputSource,q.frame,l||a),xe.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ne);for(let q=0;q<C.length;q++){let K=R[q];K!==null&&(R[q]=null,C[q].disconnect(K))}k=null,Y=null,m.reset();for(let q in d)delete d[q];e.setRenderTarget(E),p=null,f=null,u=null,s=null,S=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ne),w.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(L),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Pe=null,Ee=null;w.depth&&(Ee=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=w.stencil?Zi:Li,Pe=w.stencil?Yi:Xn);let Ye={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ye),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new cn(f.textureWidth,f.textureHeight,{format:$t,type:an,depthTexture:new Ss(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new cn(p.framebufferWidth,p.framebufferHeight,{format:$t,type:an,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(q){for(let K=0;K<q.removed.length;K++){let xe=q.removed[K],Pe=R.indexOf(xe);Pe>=0&&(R[Pe]=null,C[Pe].disconnect(xe))}for(let K=0;K<q.added.length;K++){let xe=q.added[K],Pe=R.indexOf(xe);if(Pe===-1){for(let Ye=0;Ye<C.length;Ye++)if(Ye>=R.length){R.push(xe),Pe=Ye;break}else if(R[Ye]===null){R[Ye]=xe,Pe=Ye;break}if(Pe===-1)break}let Ee=C[Pe];Ee&&Ee.connect(xe)}}let H=new U,oe=new U;function me(q,K,xe){H.setFromMatrixPosition(K.matrixWorld),oe.setFromMatrixPosition(xe.matrixWorld);let Pe=H.distanceTo(oe),Ee=K.projectionMatrix.elements,Ye=xe.projectionMatrix.elements,et=Ee[14]/(Ee[10]-1),T=Ee[14]/(Ee[10]+1),Fe=(Ee[9]+1)/Ee[5],Oe=(Ee[9]-1)/Ee[5],Le=(Ee[8]-1)/Ee[0],ce=(Ye[8]+1)/Ye[0],tt=et*Le,ye=et*ce,He=Pe/(-Le+ce),ft=He*-Le;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ft),q.translateZ(He),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ee[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let at=et+He,b=T+He,_=tt-ft,B=ye+(Pe-ft),G=Fe*T/b*at,J=Oe*T/b*at;q.projectionMatrix.makePerspective(_,B,G,J,at,b),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Se(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let K=q.near,xe=q.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),z.near=y.near=M.near=K,z.far=y.far=M.far=xe,(k!==z.near||Y!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),k=z.near,Y=z.far),z.layers.mask=q.layers.mask|6,M.layers.mask=z.layers.mask&3,y.layers.mask=z.layers.mask&5;let Pe=q.parent,Ee=z.cameras;Se(z,Pe);for(let Ye=0;Ye<Ee.length;Ye++)Se(Ee[Ye],Pe);Ee.length===2?me(z,M,y):z.projectionMatrix.copy(M.projectionMatrix),Ge(q,z,Pe)};function Ge(q,K,xe){xe===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(xe.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Di*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(q){return d[q]};let We=null;function Ue(q,K){if(h=K.getViewerPose(l||a),x=K,h!==null){let xe=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Pe=!1;xe.length!==z.cameras.length&&(z.cameras.length=0,Pe=!0);for(let T=0;T<xe.length;T++){let Fe=xe[T],Oe=null;if(p!==null)Oe=p.getViewport(Fe);else{let ce=u.getViewSubImage(f,Fe);Oe=ce.viewport,T===0&&(e.setRenderTargetTextures(S,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(S))}let Le=P[T];Le===void 0&&(Le=new wt,Le.layers.enable(T),Le.viewport=new dt,P[T]=Le),Le.matrix.fromArray(Fe.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Fe.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),T===0&&(z.matrix.copy(Le.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Pe===!0&&z.cameras.push(Le)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let T=u.getDepthInformation(xe[0]);T&&T.isValid&&T.texture&&m.init(T,s.renderState)}if(Ee&&Ee.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let T=0;T<xe.length;T++){let Fe=xe[T].camera;if(Fe){let Oe=d[Fe];Oe||(Oe=new bs,d[Fe]=Oe);let Le=u.getCameraImage(Fe);Oe.sourceTexture=Le}}}}for(let xe=0;xe<C.length;xe++){let Pe=R[xe],Ee=C[xe];Pe!==null&&Ee!==void 0&&Ee.update(Pe,K,l||a)}We&&We(q,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),x=null}let Ze=new zc;Ze.setAnimationLoop(Ue),this.setAnimationLoop=function(q){We=q},this.dispose=function(){}}},ci=new sn,Sm=new ut;function bm(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Bo(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,E,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,w,E):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Mt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Mt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=e.get(d),E=w.envMap,S=w.envMapRotation;E&&(m.envMap.value=E,ci.copy(S),ci.x*=-1,ci.y*=-1,ci.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),m.envMapRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(ci)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,w,E){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=E*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Mt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let w=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Em(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,E){let S=E.program;n.uniformBlockBinding(w,S)}function l(w,E){let S=s[w.id];S===void 0&&(x(w),S=h(w),s[w.id]=S,w.addEventListener("dispose",m));let C=E.program;n.updateUBOMapping(w,C);let R=e.render.frame;r[w.id]!==R&&(f(w),r[w.id]=R)}function h(w){let E=u();w.__bindingPointIndex=E;let S=i.createBuffer(),C=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,C,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let E=s[w.id],S=w.uniforms,C=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,L=S.length;R<L;R++){let O=Array.isArray(S[R])?S[R]:[S[R]];for(let M=0,y=O.length;M<y;M++){let P=O[M];if(p(P,R,M,C)===!0){let z=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],Y=0;for(let $=0;$<k.length;$++){let X=k[$],ne=v(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,z+Y,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,Y),Y+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,E,S,C){let R=w.value,L=E+"_"+S;if(C[L]===void 0)return typeof R=="number"||typeof R=="boolean"?C[L]=R:C[L]=R.clone(),!0;{let O=C[L];if(typeof R=="number"||typeof R=="boolean"){if(O!==R)return C[L]=R,!0}else if(O.equals(R)===!1)return O.copy(R),!0}return!1}function x(w){let E=w.uniforms,S=0,C=16;for(let L=0,O=E.length;L<O;L++){let M=Array.isArray(E[L])?E[L]:[E[L]];for(let y=0,P=M.length;y<P;y++){let z=M[y],k=Array.isArray(z.value)?z.value:[z.value];for(let Y=0,$=k.length;Y<$;Y++){let X=k[Y],ne=v(X),H=S%C,oe=H%ne.boundary,me=H+oe;S+=oe,me!==0&&C-me<ne.storage&&(S+=C-me),z.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=S,S+=ne.storage}}}let R=S%C;return R>0&&(S+=C-R),w.__size=S,w.__cache={},this}function v(w){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function m(w){let E=w.target;E.removeEventListener("dispose",m);let S=a.indexOf(E.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Ua=class{constructor(e={}){let{canvas:t=uc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,w=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1;this._outputColorSpace=Tt;let R=0,L=0,O=null,M=-1,y=null,P=new dt,z=new dt,k=null,Y=new Xe(0),$=0,X=t.width,ne=t.height,H=1,oe=null,me=null,Se=new dt(0,0,X,ne),Ge=new dt(0,0,X,ne),We=!1,Ue=new ki,Ze=!1,q=!1,K=new ut,xe=new U,Pe=new dt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function et(){return O===null?H:1}let T=n;function Fe(g,A){return t.getContext(g,A)}try{let g={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",j,!1),T===null){let A="webgl2";if(T=Fe(A,g),T===null)throw Fe(A)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(g){throw console.error("THREE.WebGLRenderer: "+g.message),g}let Oe,Le,ce,tt,ye,He,ft,at,b,_,B,G,J,V,Te,se,ve,be,ee,de,Ae,Me,he,Be;function I(){Oe=new kf(T),Oe.init(),Me=new vm(T,Oe),Le=new Nf(T,Oe,e,Me),ce=new _m(T,Oe),Le.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),tt=new Xf(T),ye=new sm,He=new xm(T,Oe,ce,ye,Le,Me,tt),ft=new Of(S),at=new Vf(S),b=new Jh(T),he=new Df(T,b),_=new Gf(T,b,tt,he),B=new Yf(T,_,b,tt),ee=new qf(T,Le,He),se=new Ff(ye),G=new im(S,ft,at,Oe,Le,he,se),J=new bm(S,ye),V=new am,Te=new dm(Oe),be=new Lf(S,ft,at,ce,B,p,c),ve=new mm(S,B,Le),Be=new Em(T,tt,Le,ce),de=new Uf(T,Oe,tt),Ae=new Wf(T,Oe,tt),tt.programs=G.programs,S.capabilities=Le,S.extensions=Oe,S.properties=ye,S.renderLists=V,S.shadowMap=ve,S.state=ce,S.info=tt}I();let te=new nl(S,T);this.xr=te,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let g=Oe.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){let g=Oe.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(g){g!==void 0&&(H=g,this.setSize(X,ne,!1))},this.getSize=function(g){return g.set(X,ne)},this.setSize=function(g,A,N=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=g,ne=A,t.width=Math.floor(g*H),t.height=Math.floor(A*H),N===!0&&(t.style.width=g+"px",t.style.height=A+"px"),this.setViewport(0,0,g,A)},this.getDrawingBufferSize=function(g){return g.set(X*H,ne*H).floor()},this.setDrawingBufferSize=function(g,A,N){X=g,ne=A,H=N,t.width=Math.floor(g*N),t.height=Math.floor(A*N),this.setViewport(0,0,g,A)},this.getCurrentViewport=function(g){return g.copy(P)},this.getViewport=function(g){return g.copy(Se)},this.setViewport=function(g,A,N,F){g.isVector4?Se.set(g.x,g.y,g.z,g.w):Se.set(g,A,N,F),ce.viewport(P.copy(Se).multiplyScalar(H).round())},this.getScissor=function(g){return g.copy(Ge)},this.setScissor=function(g,A,N,F){g.isVector4?Ge.set(g.x,g.y,g.z,g.w):Ge.set(g,A,N,F),ce.scissor(z.copy(Ge).multiplyScalar(H).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(g){ce.setScissorTest(We=g)},this.setOpaqueSort=function(g){oe=g},this.setTransparentSort=function(g){me=g},this.getClearColor=function(g){return g.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(g=!0,A=!0,N=!0){let F=0;if(g){let D=!1;if(O!==null){let Q=O.texture.format;D=Q===na||Q===ta||Q===ea}if(D){let Q=O.texture.type,ae=Q===an||Q===Xn||Q===Xi||Q===Yi||Q===Qr||Q===jr,pe=be.getClearColor(),fe=be.getClearAlpha(),we=pe.r,Ce=pe.g,ie=pe.b;ae?(x[0]=we,x[1]=Ce,x[2]=ie,x[3]=fe,T.clearBufferuiv(T.COLOR,0,x)):(v[0]=we,v[1]=Ce,v[2]=ie,v[3]=fe,T.clearBufferiv(T.COLOR,0,v))}else F|=T.COLOR_BUFFER_BIT}A&&(F|=T.DEPTH_BUFFER_BIT),N&&(F|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",j,!1),be.dispose(),V.dispose(),Te.dispose(),ye.dispose(),ft.dispose(),at.dispose(),B.dispose(),he.dispose(),Be.dispose(),G.dispose(),te.dispose(),te.removeEventListener("sessionstart",gt),te.removeEventListener("sessionend",fi),on.stop()};function re(g){g.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let g=tt.autoReset,A=ve.enabled,N=ve.autoUpdate,F=ve.needsUpdate,D=ve.type;I(),tt.autoReset=g,ve.enabled=A,ve.autoUpdate=N,ve.needsUpdate=F,ve.type=D}function j(g){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function Z(g){let A=g.target;A.removeEventListener("dispose",Z),ge(A)}function ge(g){ze(g),ye.remove(g)}function ze(g){let A=ye.get(g).programs;A!==void 0&&(A.forEach(function(N){G.releaseProgram(N)}),g.isShaderMaterial&&G.releaseShaderCache(g))}this.renderBufferDirect=function(g,A,N,F,D,Q){A===null&&(A=Ee);let ae=D.isMesh&&D.matrixWorld.determinant()<0,pe=gi(g,A,N,F,D);ce.setMaterial(F,ae);let fe=N.index,we=1;if(F.wireframe===!0){if(fe=_.getWireframeAttribute(N),fe===void 0)return;we=2}let Ce=N.drawRange,ie=N.attributes.position,Ne=Ce.start*we,Ke=(Ce.start+Ce.count)*we;Q!==null&&(Ne=Math.max(Ne,Q.start*we),Ke=Math.min(Ke,(Q.start+Q.count)*we)),fe!==null?(Ne=Math.max(Ne,0),Ke=Math.min(Ke,fe.count)):ie!=null&&(Ne=Math.max(Ne,0),Ke=Math.min(Ke,ie.count));let lt=Ke-Ne;if(lt<0||lt===1/0)return;he.setup(D,F,pe,N,fe);let rt,Qe=de;if(fe!==null&&(rt=b.get(fe),Qe=Ae,Qe.setIndex(rt)),D.isMesh)F.wireframe===!0?(ce.setLineWidth(F.wireframeLinewidth*et()),Qe.setMode(T.LINES)):Qe.setMode(T.TRIANGLES);else if(D.isLine){let Ie=F.linewidth;Ie===void 0&&(Ie=1),ce.setLineWidth(Ie*et()),D.isLineSegments?Qe.setMode(T.LINES):D.isLineLoop?Qe.setMode(T.LINE_LOOP):Qe.setMode(T.LINE_STRIP)}else D.isPoints?Qe.setMode(T.POINTS):D.isSprite&&Qe.setMode(T.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Ui("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))Qe.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Ie=D._multiDrawStarts,ct=D._multiDrawCounts,je=D._multiDrawCount,Nt=fe?b.get(fe).bytesPerElement:1,_i=ye.get(F).currentProgram.getUniforms();for(let Ft=0;Ft<je;Ft++)_i.setValue(T,"_gl_DrawID",Ft),Qe.render(Ie[Ft]/Nt,ct[Ft])}else if(D.isInstancedMesh)Qe.renderInstances(Ne,lt,D.count);else if(N.isInstancedBufferGeometry){let Ie=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,ct=Math.min(N.instanceCount,Ie);Qe.renderInstances(Ne,lt,ct)}else Qe.render(Ne,lt)};function nt(g,A,N){g.transparent===!0&&g.side===Zt&&g.forceSinglePass===!1?(g.side=Mt,g.needsUpdate=!0,mi(g,A,N),g.side=Xt,g.needsUpdate=!0,mi(g,A,N),g.side=Zt):mi(g,A,N)}this.compile=function(g,A,N=null){N===null&&(N=g),d=Te.get(N),d.init(A),E.push(d),N.traverseVisible(function(D){D.isLight&&D.layers.test(A.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),g!==N&&g.traverseVisible(function(D){D.isLight&&D.layers.test(A.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),d.setupLights();let F=new Set;return g.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let Q=D.material;if(Q)if(Array.isArray(Q))for(let ae=0;ae<Q.length;ae++){let pe=Q[ae];nt(pe,N,D),F.add(pe)}else nt(Q,N,D),F.add(Q)}),d=E.pop(),F},this.compileAsync=function(g,A,N=null){let F=this.compile(g,A,N);return new Promise(D=>{function Q(){if(F.forEach(function(ae){ye.get(ae).currentProgram.isReady()&&F.delete(ae)}),F.size===0){D(g);return}setTimeout(Q,10)}Oe.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let $e=null;function St(g){$e&&$e(g)}function gt(){on.stop()}function fi(){on.start()}let on=new zc;on.setAnimationLoop(St),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(g){$e=g,te.setAnimationLoop(g),g===null?on.stop():on.start()},te.addEventListener("sessionstart",gt),te.addEventListener("sessionend",fi),this.render=function(g,A){if(A!==void 0&&A.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(A),A=te.getCamera()),g.isScene===!0&&g.onBeforeRender(S,g,A,O),d=Te.get(g,E.length),d.init(A),E.push(d),K.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),Ue.setFromProjectionMatrix(K,tn,A.reversedDepth),q=this.localClippingEnabled,Ze=se.init(this.clippingPlanes,q),m=V.get(g,w.length),m.init(),w.push(m),te.enabled===!0&&te.isPresenting===!0){let Q=S.xr.getDepthSensingMesh();Q!==null&&Jt(Q,A,-1/0,S.sortObjects)}Jt(g,A,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(oe,me),Ye=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ye&&be.addToRenderList(m,g),this.info.render.frame++,Ze===!0&&se.beginShadows();let N=d.state.shadowsArray;ve.render(N,g,A),Ze===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let F=m.opaque,D=m.transmissive;if(d.setupLights(),A.isArrayCamera){let Q=A.cameras;if(D.length>0)for(let ae=0,pe=Q.length;ae<pe;ae++){let fe=Q[ae];es(F,D,g,fe)}Ye&&be.render(g);for(let ae=0,pe=Q.length;ae<pe;ae++){let fe=Q[ae];pi(m,g,fe,fe.viewport)}}else D.length>0&&es(F,D,g,A),Ye&&be.render(g),pi(m,g,A);O!==null&&L===0&&(He.updateMultisampleRenderTarget(O),He.updateRenderTargetMipmap(O)),g.isScene===!0&&g.onAfterRender(S,g,A),he.resetDefaultState(),M=-1,y=null,E.pop(),E.length>0?(d=E[E.length-1],Ze===!0&&se.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Jt(g,A,N,F){if(g.visible===!1)return;if(g.layers.test(A.layers)){if(g.isGroup)N=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(A);else if(g.isLight)d.pushLight(g),g.castShadow&&d.pushShadow(g);else if(g.isSprite){if(!g.frustumCulled||Ue.intersectsSprite(g)){F&&Pe.setFromMatrixPosition(g.matrixWorld).applyMatrix4(K);let ae=B.update(g),pe=g.material;pe.visible&&m.push(g,ae,pe,N,Pe.z,null)}}else if((g.isMesh||g.isLine||g.isPoints)&&(!g.frustumCulled||Ue.intersectsObject(g))){let ae=B.update(g),pe=g.material;if(F&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),Pe.copy(g.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Pe.copy(ae.boundingSphere.center)),Pe.applyMatrix4(g.matrixWorld).applyMatrix4(K)),Array.isArray(pe)){let fe=ae.groups;for(let we=0,Ce=fe.length;we<Ce;we++){let ie=fe[we],Ne=pe[ie.materialIndex];Ne&&Ne.visible&&m.push(g,ae,Ne,N,Pe.z,ie)}}else pe.visible&&m.push(g,ae,pe,N,Pe.z,null)}}let Q=g.children;for(let ae=0,pe=Q.length;ae<pe;ae++)Jt(Q[ae],A,N,F)}function pi(g,A,N,F){let D=g.opaque,Q=g.transmissive,ae=g.transparent;d.setupLightsView(N),Ze===!0&&se.setGlobalState(S.clippingPlanes,N),F&&ce.viewport(P.copy(F)),D.length>0&&fn(D,A,N),Q.length>0&&fn(Q,A,N),ae.length>0&&fn(ae,A,N),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function es(g,A,N,F){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[F.id]===void 0&&(d.state.transmissionRenderTarget[F.id]=new cn(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?qi:an,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let Q=d.state.transmissionRenderTarget[F.id],ae=F.viewport||P;Q.setSize(ae.z*S.transmissionResolutionScale,ae.w*S.transmissionResolutionScale);let pe=S.getRenderTarget(),fe=S.getActiveCubeFace(),we=S.getActiveMipmapLevel();S.setRenderTarget(Q),S.getClearColor(Y),$=S.getClearAlpha(),$<1&&S.setClearColor(16777215,.5),S.clear(),Ye&&be.render(N);let Ce=S.toneMapping;S.toneMapping=An;let ie=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),d.setupLightsView(F),Ze===!0&&se.setGlobalState(S.clippingPlanes,F),fn(g,N,F),He.updateMultisampleRenderTarget(Q),He.updateRenderTargetMipmap(Q),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Ke=0,lt=A.length;Ke<lt;Ke++){let rt=A[Ke],Qe=rt.object,Ie=rt.geometry,ct=rt.material,je=rt.group;if(ct.side===Zt&&Qe.layers.test(F.layers)){let Nt=ct.side;ct.side=Mt,ct.needsUpdate=!0,ts(Qe,N,F,Ie,ct,je),ct.side=Nt,ct.needsUpdate=!0,Ne=!0}}Ne===!0&&(He.updateMultisampleRenderTarget(Q),He.updateRenderTargetMipmap(Q))}S.setRenderTarget(pe,fe,we),S.setClearColor(Y,$),ie!==void 0&&(F.viewport=ie),S.toneMapping=Ce}function fn(g,A,N){let F=A.isScene===!0?A.overrideMaterial:null;for(let D=0,Q=g.length;D<Q;D++){let ae=g[D],pe=ae.object,fe=ae.geometry,we=ae.group,Ce=ae.material;Ce.allowOverride===!0&&F!==null&&(Ce=F),pe.layers.test(N.layers)&&ts(pe,A,N,fe,Ce,we)}}function ts(g,A,N,F,D,Q){g.onBeforeRender(S,A,N,F,D,Q),g.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),D.onBeforeRender(S,A,N,F,g,Q),D.transparent===!0&&D.side===Zt&&D.forceSinglePass===!1?(D.side=Mt,D.needsUpdate=!0,S.renderBufferDirect(N,A,F,D,g,Q),D.side=Xt,D.needsUpdate=!0,S.renderBufferDirect(N,A,F,D,g,Q),D.side=Zt):S.renderBufferDirect(N,A,F,D,g,Q),g.onAfterRender(S,A,N,F,D,Q)}function mi(g,A,N){A.isScene!==!0&&(A=Ee);let F=ye.get(g),D=d.state.lights,Q=d.state.shadowsArray,ae=D.state.version,pe=G.getParameters(g,D.state,Q,A,N),fe=G.getProgramCacheKey(pe),we=F.programs;F.environment=g.isMeshStandardMaterial?A.environment:null,F.fog=A.fog,F.envMap=(g.isMeshStandardMaterial?at:ft).get(g.envMap||F.environment),F.envMapRotation=F.environment!==null&&g.envMap===null?A.environmentRotation:g.envMapRotation,we===void 0&&(g.addEventListener("dispose",Z),we=new Map,F.programs=we);let Ce=we.get(fe);if(Ce!==void 0){if(F.currentProgram===Ce&&F.lightsStateVersion===ae)return ns(g,pe),Ce}else pe.uniforms=G.getUniforms(g),g.onBeforeCompile(pe,S),Ce=G.acquireProgram(pe,fe),we.set(fe,Ce),F.uniforms=pe.uniforms;let ie=F.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(ie.clippingPlanes=se.uniform),ns(g,pe),F.needsLights=Vs(g),F.lightsStateVersion=ae,F.needsLights&&(ie.ambientLightColor.value=D.state.ambient,ie.lightProbe.value=D.state.probe,ie.directionalLights.value=D.state.directional,ie.directionalLightShadows.value=D.state.directionalShadow,ie.spotLights.value=D.state.spot,ie.spotLightShadows.value=D.state.spotShadow,ie.rectAreaLights.value=D.state.rectArea,ie.ltc_1.value=D.state.rectAreaLTC1,ie.ltc_2.value=D.state.rectAreaLTC2,ie.pointLights.value=D.state.point,ie.pointLightShadows.value=D.state.pointShadow,ie.hemisphereLights.value=D.state.hemi,ie.directionalShadowMap.value=D.state.directionalShadowMap,ie.directionalShadowMatrix.value=D.state.directionalShadowMatrix,ie.spotShadowMap.value=D.state.spotShadowMap,ie.spotLightMatrix.value=D.state.spotLightMatrix,ie.spotLightMap.value=D.state.spotLightMap,ie.pointShadowMap.value=D.state.pointShadowMap,ie.pointShadowMatrix.value=D.state.pointShadowMatrix),F.currentProgram=Ce,F.uniformsList=null,Ce}function Hs(g){if(g.uniformsList===null){let A=g.currentProgram.getUniforms();g.uniformsList=Ki.seqWithValue(A.seq,g.uniforms)}return g.uniformsList}function ns(g,A){let N=ye.get(g);N.outputColorSpace=A.outputColorSpace,N.batching=A.batching,N.batchingColor=A.batchingColor,N.instancing=A.instancing,N.instancingColor=A.instancingColor,N.instancingMorph=A.instancingMorph,N.skinning=A.skinning,N.morphTargets=A.morphTargets,N.morphNormals=A.morphNormals,N.morphColors=A.morphColors,N.morphTargetsCount=A.morphTargetsCount,N.numClippingPlanes=A.numClippingPlanes,N.numIntersection=A.numClipIntersection,N.vertexAlphas=A.vertexAlphas,N.vertexTangents=A.vertexTangents,N.toneMapping=A.toneMapping}function gi(g,A,N,F,D){A.isScene!==!0&&(A=Ee),He.resetTextureUnits();let Q=A.fog,ae=F.isMeshStandardMaterial?A.environment:null,pe=O===null?S.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ti,fe=(F.isMeshStandardMaterial?at:ft).get(F.envMap||ae),we=F.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Ce=!!N.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),ie=!!N.morphAttributes.position,Ne=!!N.morphAttributes.normal,Ke=!!N.morphAttributes.color,lt=An;F.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(lt=S.toneMapping);let rt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Qe=rt!==void 0?rt.length:0,Ie=ye.get(F),ct=d.state.lights;if(Ze===!0&&(q===!0||g!==y)){let Ct=g===y&&F.id===M;se.setState(F,g,Ct)}let je=!1;F.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==ct.state.version||Ie.outputColorSpace!==pe||D.isBatchedMesh&&Ie.batching===!1||!D.isBatchedMesh&&Ie.batching===!0||D.isBatchedMesh&&Ie.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Ie.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Ie.instancing===!1||!D.isInstancedMesh&&Ie.instancing===!0||D.isSkinnedMesh&&Ie.skinning===!1||!D.isSkinnedMesh&&Ie.skinning===!0||D.isInstancedMesh&&Ie.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Ie.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Ie.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Ie.instancingMorph===!1&&D.morphTexture!==null||Ie.envMap!==fe||F.fog===!0&&Ie.fog!==Q||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==se.numPlanes||Ie.numIntersection!==se.numIntersection)||Ie.vertexAlphas!==we||Ie.vertexTangents!==Ce||Ie.morphTargets!==ie||Ie.morphNormals!==Ne||Ie.morphColors!==Ke||Ie.toneMapping!==lt||Ie.morphTargetsCount!==Qe)&&(je=!0):(je=!0,Ie.__version=F.version);let Nt=Ie.currentProgram;je===!0&&(Nt=mi(F,A,D));let _i=!1,Ft=!1,is=!1,ht=Nt.getUniforms(),kt=Ie.uniforms;if(ce.useProgram(Nt.program)&&(_i=!0,Ft=!0,is=!0),F.id!==M&&(M=F.id,Ft=!0),_i||y!==g){ce.buffers.depth.getReversed()&&g.reversedDepth!==!0&&(g._reversedDepth=!0,g.updateProjectionMatrix()),ht.setValue(T,"projectionMatrix",g.projectionMatrix),ht.setValue(T,"viewMatrix",g.matrixWorldInverse);let Lt=ht.map.cameraPosition;Lt!==void 0&&Lt.setValue(T,xe.setFromMatrixPosition(g.matrixWorld)),Le.logarithmicDepthBuffer&&ht.setValue(T,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&ht.setValue(T,"isOrthographic",g.isOrthographicCamera===!0),y!==g&&(y=g,Ft=!0,is=!0)}if(D.isSkinnedMesh){ht.setOptional(T,D,"bindMatrix"),ht.setOptional(T,D,"bindMatrixInverse");let Ct=D.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),ht.setValue(T,"boneTexture",Ct.boneTexture,He))}D.isBatchedMesh&&(ht.setOptional(T,D,"batchingTexture"),ht.setValue(T,"batchingTexture",D._matricesTexture,He),ht.setOptional(T,D,"batchingIdTexture"),ht.setValue(T,"batchingIdTexture",D._indirectTexture,He),ht.setOptional(T,D,"batchingColorTexture"),D._colorsTexture!==null&&ht.setValue(T,"batchingColorTexture",D._colorsTexture,He));let Gt=N.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&ee.update(D,N,Nt),(Ft||Ie.receiveShadow!==D.receiveShadow)&&(Ie.receiveShadow=D.receiveShadow,ht.setValue(T,"receiveShadow",D.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(kt.envMap.value=fe,kt.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&A.environment!==null&&(kt.envMapIntensity.value=A.environmentIntensity),Ft&&(ht.setValue(T,"toneMappingExposure",S.toneMappingExposure),Ie.needsLights&&Oa(kt,is),Q&&F.fog===!0&&J.refreshFogUniforms(kt,Q),J.refreshMaterialUniforms(kt,F,H,ne,d.state.transmissionRenderTarget[g.id]),Ki.upload(T,Hs(Ie),kt,He)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Ki.upload(T,Hs(Ie),kt,He),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&ht.setValue(T,"center",D.center),ht.setValue(T,"modelViewMatrix",D.modelViewMatrix),ht.setValue(T,"normalMatrix",D.normalMatrix),ht.setValue(T,"modelMatrix",D.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let Ct=F.uniformsGroups;for(let Lt=0,Ba=Ct.length;Lt<Ba;Lt++){let qn=Ct[Lt];Be.update(qn,Nt),Be.bind(qn,Nt)}}return Nt}function Oa(g,A){g.ambientLightColor.needsUpdate=A,g.lightProbe.needsUpdate=A,g.directionalLights.needsUpdate=A,g.directionalLightShadows.needsUpdate=A,g.pointLights.needsUpdate=A,g.pointLightShadows.needsUpdate=A,g.spotLights.needsUpdate=A,g.spotLightShadows.needsUpdate=A,g.rectAreaLights.needsUpdate=A,g.hemisphereLights.needsUpdate=A}function Vs(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(g,A,N){let F=ye.get(g);F.__autoAllocateDepthBuffer=g.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),ye.get(g.texture).__webglTexture=A,ye.get(g.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:N,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(g,A){let N=ye.get(g);N.__webglFramebuffer=A,N.__useDefaultFramebuffer=A===void 0};let W=T.createFramebuffer();this.setRenderTarget=function(g,A=0,N=0){O=g,R=A,L=N;let F=!0,D=null,Q=!1,ae=!1;if(g){let fe=ye.get(g);if(fe.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(T.FRAMEBUFFER,null),F=!1;else if(fe.__webglFramebuffer===void 0)He.setupRenderTarget(g);else if(fe.__hasExternalTextures)He.rebindTextures(g,ye.get(g.texture).__webglTexture,ye.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){let ie=g.depthTexture;if(fe.__boundDepthTexture!==ie){if(ie!==null&&ye.has(ie)&&(g.width!==ie.image.width||g.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(g)}}let we=g.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ae=!0);let Ce=ye.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(Ce[A])?D=Ce[A][N]:D=Ce[A],Q=!0):g.samples>0&&He.useMultisampledRTT(g)===!1?D=ye.get(g).__webglMultisampledFramebuffer:Array.isArray(Ce)?D=Ce[N]:D=Ce,P.copy(g.viewport),z.copy(g.scissor),k=g.scissorTest}else P.copy(Se).multiplyScalar(H).floor(),z.copy(Ge).multiplyScalar(H).floor(),k=We;if(N!==0&&(D=W),ce.bindFramebuffer(T.FRAMEBUFFER,D)&&F&&ce.drawBuffers(g,D),ce.viewport(P),ce.scissor(z),ce.setScissorTest(k),Q){let fe=ye.get(g.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+A,fe.__webglTexture,N)}else if(ae){let fe=A;for(let we=0;we<g.textures.length;we++){let Ce=ye.get(g.textures[we]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+we,Ce.__webglTexture,N,fe)}}else if(g!==null&&N!==0){let fe=ye.get(g.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,fe.__webglTexture,N)}M=-1},this.readRenderTargetPixels=function(g,A,N,F,D,Q,ae,pe=0){if(!(g&&g.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=ye.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&ae!==void 0&&(fe=fe[ae]),fe){ce.bindFramebuffer(T.FRAMEBUFFER,fe);try{let we=g.textures[pe],Ce=we.format,ie=we.type;if(!Le.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=g.width-F&&N>=0&&N<=g.height-D&&(g.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+pe),T.readPixels(A,N,F,D,Me.convert(Ce),Me.convert(ie),Q))}finally{let we=O!==null?ye.get(O).__webglFramebuffer:null;ce.bindFramebuffer(T.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(g,A,N,F,D,Q,ae,pe=0){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=ye.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&ae!==void 0&&(fe=fe[ae]),fe)if(A>=0&&A<=g.width-F&&N>=0&&N<=g.height-D){ce.bindFramebuffer(T.FRAMEBUFFER,fe);let we=g.textures[pe],Ce=we.format,ie=we.type;if(!Le.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ne),T.bufferData(T.PIXEL_PACK_BUFFER,Q.byteLength,T.STREAM_READ),g.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+pe),T.readPixels(A,N,F,D,Me.convert(Ce),Me.convert(ie),0);let Ke=O!==null?ye.get(O).__webglFramebuffer:null;ce.bindFramebuffer(T.FRAMEBUFFER,Ke);let lt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await dc(T,lt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ne),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Q),T.deleteBuffer(Ne),T.deleteSync(lt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(g,A=null,N=0){let F=Math.pow(2,-N),D=Math.floor(g.image.width*F),Q=Math.floor(g.image.height*F),ae=A!==null?A.x:0,pe=A!==null?A.y:0;He.setTexture2D(g,0),T.copyTexSubImage2D(T.TEXTURE_2D,N,0,0,ae,pe,D,Q),ce.unbindTexture()};let le=T.createFramebuffer(),De=T.createFramebuffer();this.copyTextureToTexture=function(g,A,N=null,F=null,D=0,Q=null){Q===null&&(D!==0?(Ui("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=D,D=0):Q=0);let ae,pe,fe,we,Ce,ie,Ne,Ke,lt,rt=g.isCompressedTexture?g.mipmaps[Q]:g.image;if(N!==null)ae=N.max.x-N.min.x,pe=N.max.y-N.min.y,fe=N.isBox3?N.max.z-N.min.z:1,we=N.min.x,Ce=N.min.y,ie=N.isBox3?N.min.z:0;else{let Gt=Math.pow(2,-D);ae=Math.floor(rt.width*Gt),pe=Math.floor(rt.height*Gt),g.isDataArrayTexture?fe=rt.depth:g.isData3DTexture?fe=Math.floor(rt.depth*Gt):fe=1,we=0,Ce=0,ie=0}F!==null?(Ne=F.x,Ke=F.y,lt=F.z):(Ne=0,Ke=0,lt=0);let Qe=Me.convert(A.format),Ie=Me.convert(A.type),ct;A.isData3DTexture?(He.setTexture3D(A,0),ct=T.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(He.setTexture2DArray(A,0),ct=T.TEXTURE_2D_ARRAY):(He.setTexture2D(A,0),ct=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,A.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,A.unpackAlignment);let je=T.getParameter(T.UNPACK_ROW_LENGTH),Nt=T.getParameter(T.UNPACK_IMAGE_HEIGHT),_i=T.getParameter(T.UNPACK_SKIP_PIXELS),Ft=T.getParameter(T.UNPACK_SKIP_ROWS),is=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,rt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,rt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,we),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ce),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ie);let ht=g.isDataArrayTexture||g.isData3DTexture,kt=A.isDataArrayTexture||A.isData3DTexture;if(g.isDepthTexture){let Gt=ye.get(g),Ct=ye.get(A),Lt=ye.get(Gt.__renderTarget),Ba=ye.get(Ct.__renderTarget);ce.bindFramebuffer(T.READ_FRAMEBUFFER,Lt.__webglFramebuffer),ce.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ba.__webglFramebuffer);for(let qn=0;qn<fe;qn++)ht&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ye.get(g).__webglTexture,D,ie+qn),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ye.get(A).__webglTexture,Q,lt+qn)),T.blitFramebuffer(we,Ce,ae,pe,Ne,Ke,ae,pe,T.DEPTH_BUFFER_BIT,T.NEAREST);ce.bindFramebuffer(T.READ_FRAMEBUFFER,null),ce.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(D!==0||g.isRenderTargetTexture||ye.has(g)){let Gt=ye.get(g),Ct=ye.get(A);ce.bindFramebuffer(T.READ_FRAMEBUFFER,le),ce.bindFramebuffer(T.DRAW_FRAMEBUFFER,De);for(let Lt=0;Lt<fe;Lt++)ht?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Gt.__webglTexture,D,ie+Lt):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Gt.__webglTexture,D),kt?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ct.__webglTexture,Q,lt+Lt):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ct.__webglTexture,Q),D!==0?T.blitFramebuffer(we,Ce,ae,pe,Ne,Ke,ae,pe,T.COLOR_BUFFER_BIT,T.NEAREST):kt?T.copyTexSubImage3D(ct,Q,Ne,Ke,lt+Lt,we,Ce,ae,pe):T.copyTexSubImage2D(ct,Q,Ne,Ke,we,Ce,ae,pe);ce.bindFramebuffer(T.READ_FRAMEBUFFER,null),ce.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else kt?g.isDataTexture||g.isData3DTexture?T.texSubImage3D(ct,Q,Ne,Ke,lt,ae,pe,fe,Qe,Ie,rt.data):A.isCompressedArrayTexture?T.compressedTexSubImage3D(ct,Q,Ne,Ke,lt,ae,pe,fe,Qe,rt.data):T.texSubImage3D(ct,Q,Ne,Ke,lt,ae,pe,fe,Qe,Ie,rt):g.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Q,Ne,Ke,ae,pe,Qe,Ie,rt.data):g.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Q,Ne,Ke,rt.width,rt.height,Qe,rt.data):T.texSubImage2D(T.TEXTURE_2D,Q,Ne,Ke,ae,pe,Qe,Ie,rt);T.pixelStorei(T.UNPACK_ROW_LENGTH,je),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Nt),T.pixelStorei(T.UNPACK_SKIP_PIXELS,_i),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ft),T.pixelStorei(T.UNPACK_SKIP_IMAGES,is),Q===0&&A.generateMipmaps&&T.generateMipmap(ct),ce.unbindTexture()},this.initRenderTarget=function(g){ye.get(g).__webglFramebuffer===void 0&&He.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?He.setTextureCube(g,0):g.isData3DTexture?He.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?He.setTexture2DArray(g,0):He.setTexture2D(g,0),ce.unbindTexture()},this.resetState=function(){R=0,L=0,O=null,ce.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};async function Xc(i){let e=new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t=new DataView(e.buffer).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s=4+t,r=(o,c,l,h=0,u=1,f=1)=>{for(let p=0,x=0;p<o;p++){let v=e[s+p]|(c?e[s+o+p]<<8:0);x+=v>>>1^-(v&1),l[p*u+h]=(c?l instanceof Uint16Array?x&65535:x<<16>>16:l instanceof Uint8Array?x&255:x<<24>>24)*f}s+=c?o*2:o},a=n.m.map(o=>{let c=new Ht,l=new Float32Array(o.v*3),h=new Int8Array(o.v*4);for(let f=0;f<3;f++)r(o.v,!0,l,f,3,n.e/32767);for(let f=0;f<3;f++)r(o.v,!1,h,f,4);if(c.setAttribute("position",new yt(l,3)),c.setAttribute("normal",new Vi(new Hi(h,4),3,0,!0)),o.c){let f=new Uint8Array(o.v*4).fill(255);for(let p=0;p<3;p++)r(o.v,!1,f,p,4);c.setAttribute("color",new Vi(new Hi(f,4),3,0,!0))}if(o.u){let f=new Float32Array(o.v*2);for(let p=0;p<2;p++)r(o.v,!0,f,p,2,1/1024);c.setAttribute("uv",new yt(f,2))}let u=new Uint16Array(o.i);return r(o.i,!0,u),c.setIndex(new yt(u,1)),c});return n.o.map(([o,c,l,h,u])=>({nom:o,forme:a[c],x:l,y:h,z:u}))}var qc=sl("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");var Rt=document.getElementById("plug"),di=Rt.parentElement,zs=matchMedia("(prefers-reduced-motion: reduce)").matches,Yc=12123950,Fa=()=>di.classList.add("sans3d"),Ut;try{Ut=new Ua({canvas:Rt,alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{Fa(),document.dispatchEvent(new Event("plug-pret"))}if(Ut){let w=function(W,le,De,g=1,A=!1){W.vertexColors=!0,W.customProgramCacheKey=()=>[le,De,g,A,W.transmission].join(),W.onBeforeCompile=N=>{f(N),N.fragmentShader=N.fragmentShader.replace("#include <color_fragment>","").replace("#include <emissivemap_fragment>",`
	float bord = vColor.r, jour = .5 + .5 * dot(normalize(vNormal), normalize(vec3(-.45, .62, .64)));
	totalEmissiveRadiance *= mix(${le.toFixed(3)}, ${De.toFixed(3)} * mix(.22, 1., jour * jour), bord);`).replace("#include <opaque_fragment>",`outgoingLight *= mix(1., ${g.toFixed(2)}, vColor.r) * (1. - .92 * vColor.g)${A?" * vColor.b":""};
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
	{ float eclat = max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b)); gl_FragColor.a = ${W.transmission?"max(gl_FragColor.a, eclat)":"eclat"}; }`)}},ne=function(W){for(let{nom:le,forme:De,x:g,y:A,z:N}of W){let[,F,D]=le.match(/^([a-z_]+?)_?(\d?)$/),Q=D-1;if(F==="corps"){let pe=new mt(De,C);M=new mt(De,R),O=new mt(De,E),pe.renderOrder=M.renderOrder=9,P.add(pe,M,O);continue}let ae=new mt(De,F==="fil"?k[Q].mat:F==="contact"?k[Q].or:F.startsWith("texte")?d.encre:F==="cuivre"?d.cuivre:F==="croisillon"?d.croix:d.fluo);ae.position.set(g,A,N),ae.castShadow=ae.receiveShadow=!0,D&&(ae.userData.broche=Q),z.push(ae),P.add(ae)}},Ee=function(){let W=di.clientWidth;We=di.clientHeight;let le=document.createElement("i");le.style.cssText="position:absolute;width:var(--cable)",di.append(le),Ze=le.getBoundingClientRect().width*.46,le.remove(),Pe.flat().forEach(D=>{D.style.transform=""});let De=di.getBoundingClientRect(),[g,A]=Pe[0].map(D=>D.getBoundingClientRect());K=A.left-g.right,xe=Pe.map(([D])=>{let Q=D.getBoundingClientRect();return{haut:We/2-(Q.top-De.top),bas:We/2-(Q.bottom-De.top)}}),Ue=Math.min(K*.86/12.9,(We-146)/42.1),q=Math.min(We/2-(g.top-De.top)-17.5*Ue,We/2-86-21.9*Ue);let N=Math.max(0,Math.floor((W-Ue*32)/2));Ge=W-N*2,Rt.style.cssText=`left:${N}px;width:${Ge}px`,Ut.setPixelRatio(i),Ut.setSize(Ge,We,!1),t.aspect=Ge/We,t.position.z=We/2/Math.tan(Os.degToRad(10)),t.updateProjectionMatrix(),P.scale.setScalar(Ue),h.value=Ue*34,u.value=Ue*7,p.position.set(-34*Ue,48*Ue+q,70*Ue),p.target.position.set(0,q,0),x.position.set(50*Ue,18*Ue,-30*Ue);let F=p.shadow.camera;F.left=F.bottom=-30*Ue,F.right=F.top=30*Ue,F.near=10*Ue,F.far=170*Ue,F.updateProjectionMatrix(),p.shadow.normalBias=Ue*.06,p.shadow.bias=-6e-4},Ye=function(){let W=H.getContext("2d");W.fillStyle="#b8ff2e",W.fillRect(0,0,2048,128),W.fillStyle="#34500a",W.font="750 27px Archivo, sans-serif",W.letterSpacing="3px";for(let le of[32,96])W.fillText("JZ CAT.6 U/UTP 4 PAIRES  000 M",60,le+10);oe.needsUpdate=!0},Be=function(W){let le=Math.min(.05,Math.max(.001,(W-ee)/1e3));he+=((W-Ae>12e3?0:1)-he)*(1-Math.exp(-le*2.5)),Me+=le*1e3*he,ee=W;let De=1-Math.exp(-le*4.6);if(T.x+=((ce?0:et.x)-T.x)*De,T.y+=((ce?0:et.y)-T.y)*De,!ce){Fe.y+=Fe.vy*le*60,Fe.x+=Fe.vx*le*60;let ie=Math.exp(-le*3);Fe.vy*=ie,Fe.vx*=ie;let Ne=Math.round(Fe.y/(Math.PI*2))*Math.PI*2,Ke=Math.abs(Fe.vy)<.012?1-Math.exp(-le*2.6):0;Fe.y+=(Ne-Fe.y)*Ke,Fe.x+=(0-Fe.x)*(1-Math.exp(-le*2.6))}let g=G===null?0:Math.max(0,(W-G)/1e3),A=5,N=.74,F=A*Math.sqrt(1-N*N),D=g>2.6?1:1-Math.exp(-N*A*g)*(Math.cos(F*g)+N*A/F*Math.sin(F*g)),Q=Math.min(1,scrollY/We),ae=q-We*1.08*(1-D)+Math.sin(Me/1400)*Ue*.32;if(J){let ie=ae+21.5*Ue;Pe.forEach(([Ne,Ke],lt)=>{let rt=B((ie-xe[lt].bas+150)/210),Qe=(1-rt)*(K/2-We*.003);Ne.style.transform=Qe>.3?`translateX(${Qe.toFixed(1)}px)`:"",Ke.style.transform=Qe>.3?`translateX(${(-Qe).toFixed(1)}px)`:""}),g>2.6&&(J=!1)}if(P.position.set(T.x*Ue*1.4,ae,0),P.rotation.set(.16+T.y*.24+Fe.x,-.48+T.x*.62+Math.sin(Me/2300)*.06+Q*2.2+Fe.y+(1-D)*2.6,.09-T.x*.13),l.value.copy(P.position).y+=Ue*6,P.updateMatrixWorld(),m.value.getNormalMatrix(P.matrixWorld),et.la&&!ce&&D>.9&&ft++%3===0){let ie=b();Rt.classList.toggle("prend",ie!==null&&ie!==-2),Rt.classList.toggle("mene",ie===-2),ie!==null&&ie>=0&&ie!==He&&document.dispatchEvent(new CustomEvent("note",{detail:ie})),He=ie===null?-1:ie,at(ie===null?null:ie===-2?"Suivre le c\xE2ble":ie<0?"Tourner":`Broche ${ie+1}, ${Y[ie]}`)}else!et.la&&ye&&(He=-1,at(null),Rt.classList.remove("prend","mene"));k.forEach((ie,Ne)=>{ie.force+=((Ne===He&&!ce?1:0)-ie.force)*(1-Math.exp(-le*14)),ie.mat.emissiveIntensity=ie.force*.7,ie.or.emissiveIntensity=.3+ie.force*3}),V.set(0,-18.5,0).applyMatrix4(P.matrixWorld),Te.set(0,-20.6,0).applyMatrix4(P.matrixWorld),se.subVectors(Te,V).normalize();let pe=-We/2-40,fe=Math.max(40,V.y-pe),we=V.clone().addScaledVector(se,fe*.55);de||(ve.copy(we),de=!0);for(let ie=0;ie<3;ie++)be.addScaledVector(we.clone().sub(ve),150*le/3).multiplyScalar(Math.exp(-9*le/3)),ve.addScaledVector(be,le/3);zs&&ve.copy(we);let Ce=new Gi(V,ve,new U(0,pe+fe*.5,0),new U(0,pe,0));Se.geometry.dispose(),Se.geometry=new ws(Ce,48,Ze,20),oe.repeat.x=fe/(Ze*2.17*32),Ut.render(e,t)},$e=function(W){ge=W;let le=Z[W][1];i=Z[W][0],O.material=le?L:E,M.visible=!le,C.envMapIntensity=le?S*.5:S,Ut.transmissionResolutionScale=i>1.5?.8:1},ts=function(W){$e(W),Ee(),fn(800)},mi=function(W){if(document.hidden||W<on){Jt=0,gt=[];return}if(!Jt++){pi=W;return}if(W-pi<1e3||Jt<4||!gt.length)return;let le=(W-pi)/(Jt-1),De=gt.sort((g,A)=>g-A)[gt.length>>1];if(Jt=0,gt=[],le>22&&De>Math.max(26,le*.9)){if(ge===Z.length-1){le>70&&(_e=!0,Fa());return}nt&&(ze=ge+1,nt=!1),ts(ge+1)}else ge>ze&&++es>5&&(ts(ge-1),nt=!0)},Hs=function(W){if(fi||document.hidden)return;let le=fi=St.fenceSync(St.SYNC_GPU_COMMANDS_COMPLETE,0);if(!le)return;St.flush();let De=()=>{let g=St.clientWaitSync(le,0,0);if(g===St.TIMEOUT_EXPIRED){setTimeout(De,1);return}St.deleteSync(le),fi=null,g!==St.WAIT_FAILED&&gt.push(performance.now()-W)};setTimeout(De,1)};Rt.addEventListener("webglcontextlost",W=>{W.preventDefault(),Fa()});let i=Math.min(devicePixelRatio,2);Ut.setPixelRatio(i),Ut.toneMapping=Yr,Ut.shadowMap.enabled=!0,Ut.shadowMap.type=Or;let e=new zi,t=new wt(20,1,10,2e4),n=document.createElement("canvas");n.width=n.height=64;{let W=n.getContext("2d"),le=W.createImageData(64,64),De=g=>{let A=Math.min(1,(1-Math.abs(g/31.5-1))*2.4);return A*A*(3-2*A)};for(let g=0;g<4096;g++)le.data.fill(255,g*4,g*4+3),le.data[g*4+3]=255*De(g%64)*De(g>>6);W.putImageData(le,0,0)}let s=new ni(n),r=(W,le,De=.006,g=256)=>{let A=new zi;A.add(new mt(new Vn(48,48,48),new Hn({color:W,side:Mt})));for(let[D,Q,ae,pe,fe,we,Ce,ie=0]of le){let Ne=new mt(new ii(D,Q),new Hn({color:new Xe(Ce??16777210).multiplyScalar(we),map:s,transparent:!0,blending:Is,depthWrite:!1,side:Zt}));Ne.position.set(ae,pe,fe),Ne.lookAt(0,0,0),Ne.rotateZ(ie),A.add(Ne)}let N=new Qi(Ut),F=N.fromScene(A,De,.1,100,{size:g}).texture;return N.dispose(),F};e.environment=r(1845025,[[16,26,-16,8,10,8],[5,28,17,1,8,8],[26,10,0,19,3,7],[14,16,8,-4,-18,4],[30,30,0,-20,0,1,12123950]]),e.environmentIntensity=.6;let a=[];for(let[W,le]of[[-62,.5],[-34,1.1],[-6,.7],[22,1.7],[50,1.1]])for(let De of[-90,-30,30,90,180]){let g=W*Math.PI/180,A=De*Math.PI/180;a.push([26,6.5,Math.cos(g)*Math.sin(A)*21,Math.sin(g)*21,Math.cos(g)*Math.cos(A)*21,le*(De===-30?1.15:De===30?.85:.7),16774370])}let o=r(3812380,a),c=r(197892,[[.4,34,-17,-2,11.5,5,,.3],[2.4,34,-14,-2,14.6,.9,,.3],[.4,34,18,-2,9,4.2,,.3],[2.4,34,15,-2,13.2,.8,,.3],[.35,34,1,0,20,3.2,,.3],[.5,34,-8,3,-18,4,,.2],[34,1.3,0,19,7,6],[34,7,0,20,-6,.8],[1.4,34,-21,0,-5,.9],[1.4,34,21,0,-5,.8],[26,26,0,-20,0,.5,12123950]],.004,512),l={value:new U},h={value:1},u={value:1},f=(W,le=h)=>{Object.assign(W.uniforms,{centre:l,portee:le}),W.fragmentShader=W.fragmentShader.replace("#include <envmap_physical_pars_fragment>",`uniform vec3 centre;
uniform float portee;
`+ke.envmap_physical_pars_fragment.replace("reflectVec = inverseTransformDirection( reflectVec, viewMatrix );","reflectVec = inverseTransformDirection( reflectVec, viewMatrix ) + ( cameraPosition - vViewPosition - centre ) / portee;"))},p=new Wi(16777215,1.6),x=new Wi(14483430,.9);p.castShadow=!0,p.shadow.mapSize.set(1024,1024),p.shadow.radius=5,e.add(p,p.target,x);let v=(W,le,De=0)=>(W.vertexColors=!0,W.onBeforeCompile=g=>{f(g,le),g.fragmentShader=g.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance *= vColor.rgb;`),De&&(g.vertexShader=g.vertexShader.replace("void main() {",`varying vec3 vMat;
void main() {
	vMat = position;`),g.fragmentShader=g.fragmentShader.replace("void main() {",`varying vec3 vMat;
float brin(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float grain(vec3 p) { vec3 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); vec2 e = vec2(0, 1);
	return mix(mix(mix(brin(i), brin(i + e.yxx), f.x), mix(brin(i + e.xyx), brin(i + e.yyx), f.x), f.y), mix(mix(brin(i + e.xxy), brin(i + e.yxy), f.x), mix(brin(i + e.xyy), brin(i + e.yyy), f.x), f.y), f.z); }
void main() {`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
	{ vec3 p = vMat * 5.5 + 200.; float o = grain(p); vec2 e = vec2(.35, 0);
	normal = normalize(normal - ${De.toFixed(3)} * (normalMatrix_f * (vec3(grain(p + e.xyy), grain(p + e.yxy), grain(p + e.yyx)) - o))); }`).replace("varying vec3 vMat;",`varying vec3 vMat;
uniform mat3 normalMatrix_f;`),g.uniforms.normalMatrix_f=m)},W.customProgramCacheKey=()=>`${le===u} ${De}`,W),m={value:new Ve},d={fluo:v(new Tn({color:Yc,roughness:.52,clearcoat:.4,clearcoatRoughness:.34,envMap:e.environment,envMapIntensity:.5,emissive:Yc,emissiveIntensity:.13,toneMapped:!1}),h,.8),encre:v(new En({color:3494666,roughness:.55})),or:v(new En({color:new Xe(1,.7,.245),metalness:1,roughness:.15,envMap:o,envMapIntensity:1.05,emissive:6963968,emissiveIntensity:.3}),u),cuivre:v(new En({color:15767658,metalness:1,roughness:.3,emissive:4856840,emissiveIntensity:.5})),croix:v(new En({color:15133926,roughness:.5}))},E=new Tn({color:16777215,roughness:.012,ior:1.5,transmission:1,thickness:2.2,envMap:c,envMapIntensity:1.9,emissive:15269874,emissiveIntensity:1});w(E,.012,1.15);{let W=E.onBeforeCompile;E.onBeforeCompile=le=>{W(le),le.fragmentShader=le.fragmentShader.replace("#include <transmission_pars_fragment>",ke.transmission_pars_fragment.replace("return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );","return textureLod( transmissionSamplerMap, fragCoord.xy, 0. );"))}}let S=1.5,C=new Tn({color:0,roughness:.06,ior:1.5,envMap:c,envMapIntensity:S,side:Mt,depthWrite:!1,toneMapped:!1,emissive:15269874,emissiveIntensity:1,blending:Br,blendSrc:zr,blendDst:Pi});w(C,.005,.5,.3);let R=C.clone();R.side=Xt,w(R,.006,.75,.5,!0);let L=C.clone();L.side=Xt,L.transparent=L.toneMapped=!0,L.envMapIntensity=.7,w(L,.006,.75);let O=null,M=null,y=Ut.setClearColor;Ut.setClearColor=(W,le)=>W===16777215&&le===.5?y(0,0):y(W,le);let P=new vn,z=[],k=[],Y=["blanc-orange","orange","blanc-vert","bleu","blanc-bleu","vert","blanc-marron","marron"],$=[["#f7f7f2","#ff7a1a"],["#ff7a1a"],["#f7f7f2","#1fa445"],["#1f63e8"],["#f7f7f2","#1f63e8"],["#1fa445"],["#f7f7f2","#8a5327"],["#8a5327"]],X=(W,le)=>{let De=document.createElement("canvas");De.width=De.height=128;let g=De.getContext("2d");g.fillStyle=W,g.fillRect(0,0,128,128),g.fillStyle=le;for(let N of[-128,0,128])g.beginPath(),g.moveTo(N,0),g.lineTo(N+46,0),g.lineTo(N+174,128),g.lineTo(N+128,128),g.fill();let A=new ni(De);return A.colorSpace=Tt,A.wrapS=A.wrapT=ei,A.repeat.set(1,1/2.7),A.anisotropy=4,A};$.forEach(([W,le],De)=>k.push({mat:v(new Tn({roughness:.34,clearcoat:.5,clearcoatRoughness:.25,color:le?16777215:W,map:le?X(W,le):null,emissive:le||W,emissiveIntensity:0})),or:v(d.or.clone(),u),force:0})),e.add(P);let H=document.createElement("canvas");H.width=2048,H.height=128;let oe=new ni(H);oe.colorSpace=Tt,oe.wrapS=oe.wrapT=ei,oe.anisotropy=8;let me=new Tn({toneMapped:!1,map:oe,emissiveMap:oe,emissive:16777215,emissiveIntensity:.24,roughness:.42,clearcoat:.4,clearcoatRoughness:.4}),Se=new mt(new Ht,me);Se.receiveShadow=!0,e.add(Se);let Ge=1,We=1,Ue=1,Ze=10,q=0,K=0,xe=[],Pe=[...document.querySelectorAll(".nom > span")].map(W=>[...W.children]),et={x:0,y:0,la:!1},T={x:0,y:0},Fe={x:0,y:0,vx:0,vy:0},Oe=new Cs,Le=new Re,ce=null,tt=null,ye=null,He=-1,ft=0;addEventListener("pointermove",W=>{if(et.x=W.clientX/innerWidth*2-1,et.y=W.clientY/innerHeight*2-1,et.la=W.target===Rt,et.cx=W.clientX,et.cy=W.clientY,ce&&W.pointerId===ce.id){let le=W.clientX-ce.x,De=W.clientY-ce.y;Fe.vy=le*.011,Fe.vx=De*.007,Fe.y+=Fe.vy,Fe.x=Os.clamp(Fe.x+Fe.vx,-.9,.9),ce.x=W.clientX,ce.y=W.clientY}},{passive:!0});let at=W=>{W!==ye&&(ye=W,document.dispatchEvent(new CustomEvent("bulle",{detail:W})))},b=()=>{let W=Rt.getBoundingClientRect();Le.set((et.cx-W.left)/W.width*2-1,1-(et.cy-W.top)/W.height*2),Oe.setFromCamera(Le,t);let le=Oe.intersectObjects(P.children,!1).filter(De=>De.object.isMesh);return le.length?le.find(De=>z.includes(De.object))?.object.userData.broche??-1:Oe.intersectObject(Se,!1).length?-2:null};Rt.addEventListener("pointerdown",W=>{if(W.button)return;et.cx=W.clientX,et.cy=W.clientY;let le=b();if(le!==null){if(le===-2){tt={x:W.clientX,y:W.clientY};return}ce={id:W.pointerId,x:W.clientX,y:W.clientY};try{Rt.setPointerCapture(W.pointerId)}catch{}Rt.classList.add("tient"),document.body.classList.add("occupe"),W.pointerType==="mouse"&&W.preventDefault()}});let _=W=>{tt&&Math.hypot(W.clientX-tt.x,W.clientY-tt.y)<6&&document.dispatchEvent(new Event("suivre")),tt=null,!(!ce||W.pointerId!==ce.id)&&(ce=null,Rt.classList.remove("tient"),document.body.classList.remove("occupe"))};Rt.addEventListener("pointerup",_),Rt.addEventListener("pointercancel",_),Rt.addEventListener("pointerleave",()=>{et.la=!1});let B=W=>{let le=Os.clamp(W,0,1);return le*le*(3-2*le)},G=zs?-1e9:null,J=!zs&&!document.body.dataset.depart&&scrollY<40,V=new U,Te=new U,se=new U,ve=new U,be=new U,ee=0,de=!1,Ae=performance.now(),Me=0,he=1,I=!1,te=!0,re=!1,_e=!1,j=i,Z=[[j,!1],...j>1.5?[[1.5,!1]]:[],[Math.min(j,1.5),!0],...j>1?[[1,!0]]:[]],ge=0,ze=0,nt=!1,St=Ut.getContext(),gt=[],fi=null,on=0,Jt=0,pi=0,es=0,fn=W=>{gt=[],Jt=es=0,on=performance.now()+W},ns=W=>{if(!te||_e){re=!1;return}let le=W-Ae;if(le>15e3&&!ce){re=!1;return}if(le>3e3&&!ce)Jt=0,gt=[],W-ee>30&&Be(W);else{let De=performance.now();Be(W),Hs(De),mi(W)}requestAnimationFrame(ns)},gi=()=>{I&&!re&&!zs&&(re=!0,requestAnimationFrame(ns))},Oa=()=>{Ae=performance.now(),gi()};for(let W of["pointermove","pointerdown","scroll","keydown","touchstart","focus","depart"])addEventListener(W,Oa,{passive:!0,capture:!0});new IntersectionObserver(([W])=>{te=W.isIntersecting,te?gi():at(null)}).observe(di),new ResizeObserver(()=>{I&&(Ae=performance.now(),fn(1200),Ee(),gi(),zs&&Be(performance.now()))}).observe(di);let Vs=()=>{G===null&&(G=performance.now()+(J?560:0))};document.addEventListener("visibilitychange",()=>fn(1200)),Promise.all([Xc(qc),document.fonts.ready]).then(([W])=>{ne(W),Ye(),$e(0),Ee(),fn(1500),I=!0,document.body.dataset.depart&&Vs(),document.addEventListener("depart",Vs),Ae=performance.now(),Be(performance.now()),document.body.dataset.plug="ok",document.dispatchEvent(new Event("plug-pret")),gi()}).catch(W=>{console.warn(W),Fa(),document.dispatchEvent(new Event("plug-pret"))})}
