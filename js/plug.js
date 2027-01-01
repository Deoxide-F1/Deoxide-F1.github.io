/* Connecteur RJ45 en 3D. Contient Three.js r180, licence MIT, https://threejs.org/license */
var sl=Uint8Array.fromBase64||(()=>{for(var i=new Uint8Array(128),e=0;e<64;e++)i[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return t=>{for(var n=t.length,s=new Uint8Array((n-(t[n-1]=="=")-(t[n-2]=="="))*3/4|0),r=0,a=0;r<n;){var o=i[t.charCodeAt(r++)],c=i[t.charCodeAt(r++)],l=i[t.charCodeAt(r++)],h=i[t.charCodeAt(r++)];s[a++]=o<<2|c>>4,s[a++]=c<<4|l>>2,s[a++]=l<<6|h}return s}})();var Cl=0,vo=1,Rl=2;var yo=1,Or=2,hn=3,Xt=0,Mt=1,Jt=2,wn=0,Qn=1,Is=2,Mo=3,So=4,Br=5,On=100,Il=101,Pl=102,Ll=103,Dl=104,Ul=200,zr=201,Nl=202,Fl=203,lr=204,Pi=205,Ol=206,Bl=207,zl=208,Vl=209,Hl=210,kl=211,Gl=212,Wl=213,Xl=214,Vr=0,Hr=1,kr=2,jn=3,Gr=4,Wr=5,Xr=6,qr=7,bo=0,ql=1,Yl=2,An=0,Jl=1,$l=2,Zl=3,Kl=4,Ql=5,jl=6,Yr=7;var Eo=300,ri=301,ai=302,Jr=303,$r=304,Ps=306,ei=1e3,Fn=1001,cr=1002,qt=1003,ec=1004;var Ls=1005;var nn=1006,Zr=1007;var Wn=1008;var an=1009,To=1010,wo=1011,Xi=1012,Kr=1013,Xn=1014,un=1015,qi=1016,Qr=1017,jr=1018,Yi=1020,Ao=35902,Co=35899,Ro=1021,Io=1022,$t=1023,Li=1026,Ji=1027,Po=1028,ea=1029,Lo=1030,ta=1031;var na=1033,Ds=33776,Us=33777,Ns=33778,Fs=33779,ia=35840,sa=35841,ra=35842,aa=35843,oa=36196,la=37492,ca=37496,ha=37808,ua=37809,da=37810,fa=37811,pa=37812,ma=37813,ga=37814,_a=37815,xa=37816,va=37817,ya=37818,Ma=37819,Sa=37820,ba=37821,Ea=36492,Ta=36494,wa=36495,Aa=36283,Ca=36284,Ra=36285,Ia=36286;var ds=2300,hr=2301,or=2302,ho=2400,uo=2401,fo=2402;var tc=3200,nc=3201;var Do=0,ic=1,Cn="",Tt="srgb",ti="srgb-linear",fs="linear",st="srgb";var Kn=7680;var po=519,sc=512,rc=513,ac=514,Uo=515,oc=516,lc=517,cc=518,hc=519,ur=35044;var No="300 es",tn=2e3,ps=2001;var Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rl=1234567,ls=Math.PI/180,Di=180/Math.PI;function yn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]+"-"+bt[e&255]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[t&63|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function Fo(i,e){return(i%e+e)%e}function Jc(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function $c(i,e,t){return i!==e?(t-i)/(e-i):0}function cs(i,e,t){return(1-t)*i+t*e}function Zc(i,e,t,n){return cs(i,e,1-Math.exp(-t*n))}function Kc(i,e=1){return e-Math.abs(Fo(i,e*2)-e)}function Qc(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jc(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function eh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function th(i,e){return i+Math.random()*(e-i)}function nh(i){return i*(.5-Math.random())}function ih(i){i!==void 0&&(rl=i);let e=rl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sh(i){return i*ls}function rh(i){return i*Di}function ah(i){return(i&i-1)===0&&i!==0}function oh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ch(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*x,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*x,o*l);break;case"ZYZ":i.set(c*x,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function en(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function it(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Os={DEG2RAD:ls,RAD2DEG:Di,generateUUID:yn,clamp:qe,euclideanModulo:Fo,mapLinear:Jc,inverseLerp:$c,lerp:cs,damp:Zc,pingpong:Kc,smoothstep:Qc,smootherstep:jc,randInt:eh,randFloat:th,randFloatSpread:nh,seededRandom:ih,degToRad:sh,radToDeg:rh,isPowerOfTwo:ah,ceilPowerOfTwo:oh,floorPowerOfTwo:lh,setQuaternionFromProperEuler:ch,normalize:it,denormalize:en},Ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],x=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=x,e[t+3]=v;return}if(u!==v||c!==f||l!==p||h!==x){let m=1-o,d=c*f+l*p+h*x+u*v,w=d>=0?1:-1,E=1-d*d;if(E>Number.EPSILON){let R=Math.sqrt(E),C=Math.atan2(R,d*w);m=Math.sin(m*C)/R,o=Math.sin(o*C)/R}let S=o*w;if(c=c*m+f*S,l=l*m+p*S,h=h*m+x*S,u=u*m+v*S,m===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+h*u+c*p-l*f,e[t+1]=c*x+h*f+l*u-o*p,e[t+2]=l*x+h*p+o*f-c*u,e[t+3]=h*x-o*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*p*x,this._y=l*p*u-f*h*x,this._z=l*h*x+f*p*u,this._w=l*h*u-f*p*x;break;case"YXZ":this._x=f*h*u+l*p*x,this._y=l*p*u-f*h*x,this._z=l*h*x-f*p*u,this._w=l*h*u+f*p*x;break;case"ZXY":this._x=f*h*u-l*p*x,this._y=l*p*u+f*h*x,this._z=l*h*x+f*p*u,this._w=l*h*u-f*p*x;break;case"ZYX":this._x=f*h*u-l*p*x,this._y=l*p*u+f*h*x,this._z=l*h*x-f*p*u,this._w=l*h*u+f*p*x;break;case"YZX":this._x=f*h*u+l*p*x,this._y=l*p*u+f*h*x,this._z=l*h*x-f*p*u,this._w=l*h*u-f*p*x;break;case"XZY":this._x=f*h*u-l*p*x,this._y=l*p*u-f*h*x,this._z=l*h*x+f*p*u,this._w=l*h*u+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(al.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return za.copy(this).projectOnVector(e),this.sub(za)}reflect(e){return this.sub(za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},za=new U,al=new bn,He=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],x=n[8],v=s[0],m=s[3],d=s[6],w=s[1],E=s[4],S=s[7],R=s[2],C=s[5],L=s[8];return r[0]=a*v+o*w+c*R,r[3]=a*m+o*E+c*C,r[6]=a*d+o*S+c*L,r[1]=l*v+h*w+u*R,r[4]=l*m+h*E+u*C,r[7]=l*d+h*S+u*L,r[2]=f*v+p*w+x*R,r[5]=f*m+p*E+x*C,r[8]=f*d+p*S+x*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,p=l*r-a*c,x=t*u+n*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Va.makeScale(e,t)),this}rotate(e){return this.premultiply(Va.makeRotation(-e)),this}translate(e,t){return this.premultiply(Va.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Va=new He;function Oo(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uc(){let i=ms("canvas");return i.style.display="block",i}var ol={};function Ui(i){i in ol||(ol[i]=!0,console.warn(i))}function dc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ll=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cl=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hh(){let i={enabled:!0,workingColorSpace:ti,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===st&&(s.r=Mn(s.r),s.g=Mn(s.g),s.b=Mn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ui("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ui("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ti]:{primaries:e,whitePoint:n,transfer:fs,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:st,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}var Ze=hh();function Mn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ii(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xi,dr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xi===void 0&&(xi=ms("canvas")),xi.width=e.width,xi.height=e.height;let s=xi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mn(t[n]/255)*255):t[n]=Mn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},uh=0,Ni=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ha(s[a].image)):r.push(Ha(s[a]))}else r=Ha(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dh=0,ka=new U,Dt=class i extends Sn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fn,s=Fn,r=nn,a=Wn,o=$t,c=an,l=i.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=yn(),this.name="",this.source=new Ni(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ka).x}get height(){return this.source.getSize(ka).y}get depth(){return this.source.getSize(ka).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ei:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ei:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Eo;Dt.DEFAULT_ANISOTROPY=1;var dt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],x=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,S=(p+1)/2,R=(d+1)/2,C=(h+f)/4,L=(u+v)/4,O=(x+m)/4;return E>S&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=C/n,r=L/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=C/s,r=O/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=L/r,s=O/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fr=class extends Sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Dt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ni(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends fr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gs=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pr=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kt):Kt.fromBufferAttribute(r,a),Kt.applyMatrix4(e.matrixWorld),this.expandByPoint(Kt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ks.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(e.matrixWorld),this.union(ks)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kt),Kt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ss),Gs.subVectors(this.max,ss),vi.subVectors(e.a,ss),yi.subVectors(e.b,ss),Mi.subVectors(e.c,ss),Rn.subVectors(yi,vi),In.subVectors(Mi,yi),Yn.subVectors(vi,Mi);let t=[0,-Rn.z,Rn.y,0,-In.z,In.y,0,-Yn.z,Yn.y,Rn.z,0,-Rn.x,In.z,0,-In.x,Yn.z,0,-Yn.x,-Rn.y,Rn.x,0,-In.y,In.x,0,-Yn.y,Yn.x,0];return!Ga(t,vi,yi,Mi,Gs)||(t=[1,0,0,0,1,0,0,0,1],!Ga(t,vi,yi,Mi,Gs))?!1:(Ws.crossVectors(Rn,In),t=[Ws.x,Ws.y,Ws.z],Ga(t,vi,yi,Mi,Gs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pn=[new U,new U,new U,new U,new U,new U,new U,new U],Kt=new U,ks=new Bn,vi=new U,yi=new U,Mi=new U,Rn=new U,In=new U,Yn=new U,ss=new U,Gs=new U,Ws=new U,Jn=new U;function Ga(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Jn.fromArray(i,r);let o=s.x*Math.abs(Jn.x)+s.y*Math.abs(Jn.y)+s.z*Math.abs(Jn.z),c=e.dot(Jn),l=t.dot(Jn),h=n.dot(Jn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var fh=new Bn,rs=new U,Wa=new U,Fi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rs.subVectors(e,this.center);let t=rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(rs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rs.copy(e.center).add(Wa)),this.expandByPoint(rs.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mn=new U,Xa=new U,Xs=new U,Pn=new U,qa=new U,qs=new U,Ya=new U,_s=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mn.copy(this.origin).addScaledVector(this.direction,t),mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xa.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),Pn.copy(this.origin).sub(Xa);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xs),o=Pn.dot(this.direction),c=-Pn.dot(Xs),l=Pn.lengthSq(),h=Math.abs(1-a*a),u,f,p,x;if(h>0)if(u=a*c-o,f=a*o-c,x=r*h,u>=0)if(f>=-x)if(f<=x){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-x?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=x?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xa).addScaledVector(Xs,f),p}intersectSphere(e,t){mn.subVectors(e.center,this.origin);let n=mn.dot(this.direction),s=mn.dot(mn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mn)!==null}intersectTriangle(e,t,n,s,r){qa.subVectors(t,e),qs.subVectors(n,e),Ya.crossVectors(qa,qs);let a=this.direction.dot(Ya),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pn.subVectors(this.origin,e);let c=o*this.direction.dot(qs.crossVectors(Pn,qs));if(c<0)return null;let l=o*this.direction.dot(qa.cross(Pn));if(l<0||c+l>a)return null;let h=-o*Pn.dot(Ya);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,f,p,x,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,p,x,v,m)}set(e,t,n,s,r,a,o,c,l,h,u,f,p,x,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=x,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Si.setFromMatrixColumn(e,0).length(),r=1/Si.setFromMatrixColumn(e,1).length(),a=1/Si.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,x=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+x*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=x+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,p=c*u,x=l*h,v=l*u;t[0]=f+v*o,t[4]=x*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-x,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,p=c*u,x=l*h,v=l*u;t[0]=f-v*o,t[4]=-a*u,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,p=a*u,x=o*h,v=o*u;t[0]=c*h,t[4]=x*l-p,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=p*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,x=o*c,v=o*l;t[0]=c*h,t[4]=v-f*u,t[8]=x*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+x,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*c,p=a*l,x=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=a*h,t[9]=p*u-x,t[2]=x*u-p,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ph,e,mh)}lookAt(e,t,n){let s=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),Ln.crossVectors(n,Ot),Ln.lengthSq()===0&&(Math.abs(n.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),Ln.crossVectors(n,Ot)),Ln.normalize(),Ys.crossVectors(Ot,Ln),s[0]=Ln.x,s[4]=Ys.x,s[8]=Ot.x,s[1]=Ln.y,s[5]=Ys.y,s[9]=Ot.y,s[2]=Ln.z,s[6]=Ys.z,s[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],x=n[2],v=n[6],m=n[10],d=n[14],w=n[3],E=n[7],S=n[11],R=n[15],C=s[0],L=s[4],O=s[8],M=s[12],y=s[1],P=s[5],z=s[9],G=s[13],Y=s[2],$=s[6],X=s[10],ne=s[14],V=s[3],oe=s[7],me=s[11],Se=s[15];return r[0]=a*C+o*y+c*Y+l*V,r[4]=a*L+o*P+c*$+l*oe,r[8]=a*O+o*z+c*X+l*me,r[12]=a*M+o*G+c*ne+l*Se,r[1]=h*C+u*y+f*Y+p*V,r[5]=h*L+u*P+f*$+p*oe,r[9]=h*O+u*z+f*X+p*me,r[13]=h*M+u*G+f*ne+p*Se,r[2]=x*C+v*y+m*Y+d*V,r[6]=x*L+v*P+m*$+d*oe,r[10]=x*O+v*z+m*X+d*me,r[14]=x*M+v*G+m*ne+d*Se,r[3]=w*C+E*y+S*Y+R*V,r[7]=w*L+E*P+S*$+R*oe,r[11]=w*O+E*z+S*X+R*me,r[15]=w*M+E*G+S*ne+R*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],x=e[3],v=e[7],m=e[11],d=e[15];return x*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*p-n*c*p)+v*(+t*c*p-t*l*f+r*a*f-s*a*p+s*l*h-r*c*h)+m*(+t*l*u-t*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+d*(-s*o*h-t*c*u+t*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],x=e[12],v=e[13],m=e[14],d=e[15],w=u*m*l-v*f*l+v*c*p-o*m*p-u*c*d+o*f*d,E=x*f*l-h*m*l-x*c*p+a*m*p+h*c*d-a*f*d,S=h*v*l-x*u*l+x*o*p-a*v*p-h*o*d+a*u*d,R=x*u*c-h*v*c-x*o*f+a*v*f+h*o*m-a*u*m,C=t*w+n*E+s*S+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return e[0]=w*L,e[1]=(v*f*r-u*m*r-v*s*p+n*m*p+u*s*d-n*f*d)*L,e[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*d+n*c*d)*L,e[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*p-n*c*p)*L,e[4]=E*L,e[5]=(h*m*r-x*f*r+x*s*p-t*m*p-h*s*d+t*f*d)*L,e[6]=(x*c*r-a*m*r-x*s*l+t*m*l+a*s*d-t*c*d)*L,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*p+t*c*p)*L,e[8]=S*L,e[9]=(x*u*r-h*v*r-x*n*p+t*v*p+h*n*d-t*u*d)*L,e[10]=(a*v*r-x*o*r+x*n*l-t*v*l-a*n*d+t*o*d)*L,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*p-t*o*p)*L,e[12]=R*L,e[13]=(h*v*s-x*u*s+x*n*f-t*v*f-h*n*m+t*u*m)*L,e[14]=(x*o*s-a*v*s-x*n*c+t*v*c+a*n*m-t*o*m)*L,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*f+t*o*f)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,p=r*h,x=r*u,v=a*h,m=a*u,d=o*u,w=c*l,E=c*h,S=c*u,R=n.x,C=n.y,L=n.z;return s[0]=(1-(v+d))*R,s[1]=(p+S)*R,s[2]=(x-E)*R,s[3]=0,s[4]=(p-S)*C,s[5]=(1-(f+d))*C,s[6]=(m+w)*C,s[7]=0,s[8]=(x+E)*L,s[9]=(m-w)*L,s[10]=(1-(f+v))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Si.set(s[0],s[1],s[2]).length(),a=Si.set(s[4],s[5],s[6]).length(),o=Si.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qt.copy(this);let l=1/r,h=1/a,u=1/o;return Qt.elements[0]*=l,Qt.elements[1]*=l,Qt.elements[2]*=l,Qt.elements[4]*=h,Qt.elements[5]*=h,Qt.elements[6]*=h,Qt.elements[8]*=u,Qt.elements[9]*=u,Qt.elements[10]*=u,t.setFromRotationMatrix(Qt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=tn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),x,v;if(c)x=r/(a-r),v=a*r/(a-r);else if(o===tn)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ps)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=tn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),x,v;if(c)x=1/(a-r),v=a/(a-r);else if(o===tn)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===ps)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Si=new U,Qt=new ut,ph=new U(0,0,0),mh=new U(1,1,1),Ln=new U,Ys=new U,Ot=new U,hl=new ut,ul=new bn,sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ul.setFromEuler(this),this.setFromQuaternion(ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var Oi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gh=0,dl=new U,bi=new bn,gn=new ut,Js=new U,as=new U,_h=new U,xh=new bn,fl=new U(1,0,0),pl=new U(0,1,0),ml=new U(0,0,1),gl={type:"added"},vh={type:"removed"},Ei={type:"childadded",child:null},Ja={type:"childremoved",child:null},Pt=class i extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new sn,n=new bn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new He}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.multiply(bi),this}rotateOnWorldAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.premultiply(bi),this}rotateX(e){return this.rotateOnAxis(fl,e)}rotateY(e){return this.rotateOnAxis(pl,e)}rotateZ(e){return this.rotateOnAxis(ml,e)}translateOnAxis(e,t){return dl.copy(e).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fl,e)}translateY(e){return this.translateOnAxis(pl,e)}translateZ(e){return this.translateOnAxis(ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Js.copy(e):Js.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(as,Js,this.up):gn.lookAt(Js,as,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),bi.setFromRotationMatrix(gn),this.quaternion.premultiply(bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gl),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vh),Ja.child=e,this.dispatchEvent(Ja),Ja.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gl),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,_h),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,xh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Pt.DEFAULT_UP=new U(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jt=new U,_n=new U,$a=new U,xn=new U,Ti=new U,wi=new U,_l=new U,Za=new U,Ka=new U,Qa=new U,ja=new dt,eo=new dt,to=new dt,Nn=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),jt.subVectors(e,t),s.cross(jt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){jt.subVectors(s,t),_n.subVectors(n,t),$a.subVectors(e,t);let a=jt.dot(jt),o=jt.dot(_n),c=jt.dot($a),l=_n.dot(_n),h=_n.dot($a),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-o*h)*f,x=(a*h-o*c)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xn.x),c.addScaledVector(a,xn.y),c.addScaledVector(o,xn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return ja.setScalar(0),eo.setScalar(0),to.setScalar(0),ja.fromBufferAttribute(e,t),eo.fromBufferAttribute(e,n),to.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ja,r.x),a.addScaledVector(eo,r.y),a.addScaledVector(to,r.z),a}static isFrontFacing(e,t,n,s){return jt.subVectors(n,t),_n.subVectors(e,t),jt.cross(_n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jt.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),jt.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ti.subVectors(s,n),wi.subVectors(r,n),Za.subVectors(e,n);let c=Ti.dot(Za),l=wi.dot(Za);if(c<=0&&l<=0)return t.copy(n);Ka.subVectors(e,s);let h=Ti.dot(Ka),u=wi.dot(Ka);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ti,a);Qa.subVectors(e,r);let p=Ti.dot(Qa),x=wi.dot(Qa);if(x>=0&&p<=x)return t.copy(r);let v=p*l-c*x;if(v<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(wi,o);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return _l.subVectors(r,s),o=(u-h)/(u-h+(p-x)),t.copy(s).addScaledVector(_l,o);let d=1/(m+v+f);return a=v*d,o=f*d,t.copy(n).addScaledVector(Ti,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},$s={h:0,s:0,l:0};function no(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=Fo(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=no(a,r,e+1/3),this.g=no(a,r,e),this.b=no(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=fc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mn(e.r),this.g=Mn(e.g),this.b=Mn(e.b),this}copyLinearToSRGB(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Ze.workingToColorSpace(Et.copy(this),e),Math.round(qe(Et.r*255,0,255))*65536+Math.round(qe(Et.g*255,0,255))*256+Math.round(qe(Et.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Et.copy(this),t);let n=Et.r,s=Et.g,r=Et.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=Tt){Ze.workingToColorSpace(Et.copy(this),e);let t=Et.r,n=Et.g,s=Et.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL($s);let n=cs(Dn.h,$s.h,t),s=cs(Dn.s,$s.s,t),r=cs(Dn.l,$s.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Et=new Xe;Xe.NAMES=fc;var yh=0,zn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=yn(),this.name="",this.type="Material",this.blending=Qn,this.side=Xt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lr,this.blendDst=Pi,this.blendEquation=On,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=jn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=po,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kn,this.stencilZFail=Kn,this.stencilZPass=Kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qn&&(n.blending=this.blending),this.side!==Xt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lr&&(n.blendSrc=this.blendSrc),this.blendDst!==Pi&&(n.blendDst=this.blendDst),this.blendEquation!==On&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==jn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==po&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Kn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Kn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vn=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pt=new U,Zs=new Ce,Mh=0,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ur,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zs.fromBufferAttribute(this,t),Zs.applyMatrix3(e),this.setXY(t,Zs.x,Zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=en(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=en(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=en(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=en(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=en(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ur&&(e.usage=this.usage),e}};var xs=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vs=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var zt=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sh=0,Wt=new ut,io=new Pt,Ai=new U,Bt=new Bn,os=new Bn,vt=new U,Vt=class i extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oo(e)?vs:xs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,n){return Wt.makeTranslation(e,t,n),this.applyMatrix4(Wt),this}scale(e,t,n){return Wt.makeScale(e,t,n),this.applyMatrix4(Wt),this}lookAt(e){return io.lookAt(e),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bt.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];os.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Bt.min,os.min),Bt.expandByPoint(vt),vt.addVectors(Bt.max,os.max),Bt.expandByPoint(vt)):(Bt.expandByPoint(os.min),Bt.expandByPoint(os.max))}Bt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)vt.fromBufferAttribute(o,l),c&&(Ai.fromBufferAttribute(e,l),vt.add(Ai)),s=Math.max(s,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let O=0;O<n.count;O++)o[O]=new U,c[O]=new U;let l=new U,h=new U,u=new U,f=new Ce,p=new Ce,x=new Ce,v=new U,m=new U;function d(O,M,y){l.fromBufferAttribute(n,O),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,O),p.fromBufferAttribute(r,M),x.fromBufferAttribute(r,y),h.sub(l),u.sub(l),p.sub(f),x.sub(f);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(P),o[O].add(v),o[M].add(v),o[y].add(v),c[O].add(m),c[M].add(m),c[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let O=0,M=w.length;O<M;++O){let y=w[O],P=y.start,z=y.count;for(let G=P,Y=P+z;G<Y;G+=3)d(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let E=new U,S=new U,R=new U,C=new U;function L(O){R.fromBufferAttribute(s,O),C.copy(R);let M=o[O];E.copy(M),E.sub(R.multiplyScalar(R.dot(M))).normalize(),S.crossVectors(C,M);let P=S.dot(c[O])<0?-1:1;a.setXYZW(O,E.x,E.y,E.z,P)}for(let O=0,M=w.length;O<M;++O){let y=w[O],P=y.start,z=y.count;for(let G=P,Y=P+z;G<Y;G+=3)L(e.getX(G+0)),L(e.getX(G+1)),L(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),p=0,x=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*h;for(let d=0;d<h;d++)f[x++]=l[p++]}return new yt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xl=new ut,$n=new _s,Ks=new Fi,vl=new U,Qs=new U,js=new U,er=new U,so=new U,tr=new U,yl=new U,nr=new U,mt=class extends Pt{constructor(e=new Vt,t=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){tr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(so.fromBufferAttribute(u,e),a?tr.addScaledVector(so,h):tr.addScaledVector(so.sub(t),h))}t.add(tr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),$n.copy(e.ray).recast(e.near),!(Ks.containsPoint($n.origin)===!1&&($n.intersectSphere(Ks,vl)===null||$n.origin.distanceToSquared(vl)>(e.far-e.near)**2))&&(xl.copy(r).invert(),$n.copy(e.ray).applyMatrix4(xl),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$n)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let m=f[x],d=a[m.materialIndex],w=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=w,R=E;S<R;S+=3){let C=o.getX(S),L=o.getX(S+1),O=o.getX(S+2);s=ir(this,d,e,n,l,h,u,C,L,O),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let w=o.getX(m),E=o.getX(m+1),S=o.getX(m+2);s=ir(this,a,e,n,l,h,u,w,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let m=f[x],d=a[m.materialIndex],w=Math.max(m.start,p.start),E=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=w,R=E;S<R;S+=3){let C=S,L=S+1,O=S+2;s=ir(this,d,e,n,l,h,u,C,L,O),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let w=m,E=m+1,S=m+2;s=ir(this,a,e,n,l,h,u,w,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function bh(i,e,t,n,s,r,a,o){let c;if(e.side===Mt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Xt,o),c===null)return null;nr.copy(o),nr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(nr);return l<t.near||l>t.far?null:{distance:l,point:nr.clone(),object:i}}function ir(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Qs),i.getVertexPosition(c,js),i.getVertexPosition(l,er);let h=bh(i,e,t,n,Qs,js,er,yl);if(h){let u=new U;Nn.getBarycoord(yl,Qs,js,er,u),s&&(h.uv=Nn.getInterpolatedAttribute(s,o,c,l,u,new Ce)),r&&(h.uv1=Nn.getInterpolatedAttribute(r,o,c,l,u,new Ce)),a&&(h.normal=Nn.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};Nn.getNormal(Qs,js,er,f.normal),h.face=f,h.barycoord=u}return h}var Hn=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function x(v,m,d,w,E,S,R,C,L,O,M){let y=S/L,P=R/O,z=S/2,G=R/2,Y=C/2,$=L+1,X=O+1,ne=0,V=0,oe=new U;for(let me=0;me<X;me++){let Se=me*P-G;for(let Ge=0;Ge<$;Ge++){let We=Ge*y-z;oe[v]=We*w,oe[m]=Se*E,oe[d]=Y,l.push(oe.x,oe.y,oe.z),oe[v]=0,oe[m]=0,oe[d]=C>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(Ge/L),u.push(1-me/O),ne+=1}}for(let me=0;me<O;me++)for(let Se=0;Se<L;Se++){let Ge=f+Se+$*me,We=f+Se+$*(me+1),Ue=f+(Se+1)+$*(me+1),Je=f+(Se+1)+$*me;c.push(Ge,We,Je),c.push(We,Ue,Je),V+=6}o.addGroup(p,V,M),p+=V,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function oi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function At(i){let e={};for(let t=0;t<i.length;t++){let n=oi(i[t]);for(let s in n)e[s]=n[s]}return e}function Eh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bo(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var pc={clone:oi,merge:At},Th=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Th,this.fragmentShader=wh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oi(e.uniforms),this.uniformsGroups=Eh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ys=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Un=new U,Ml=new Ce,Sl=new Ce,wt=class extends ys{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Di*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Di*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,Ml,Sl),t.subVectors(Sl,Ml)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ls*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ci=-90,Ri=1,mr=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wt(Ci,Ri,e,t);s.layers=this.layers,this.add(s);let r=new wt(Ci,Ri,e,t);r.layers=this.layers,this.add(r);let a=new wt(Ci,Ri,e,t);a.layers=this.layers,this.add(a);let o=new wt(Ci,Ri,e,t);o.layers=this.layers,this.add(o);let c=new wt(Ci,Ri,e,t);c.layers=this.layers,this.add(c);let l=new wt(Ci,Ri,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ms=class extends Dt{constructor(e=[],t=ri,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gr=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ms(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mt,blending:wn});r.uniforms.tEquirect.value=t;let a=new mt(s,r),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=nn),new mr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},vn=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ah={type:"move"},Bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,x=.005;l.inputState.pinching&&f>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ah)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var zi=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ur,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},It=new U,Hi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=en(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=en(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=en(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=en(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=en(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ro=new U,Ch=new U,Rh=new He,ln=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ro.subVectors(n,t).cross(Ch.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ro),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rh.getNormalMatrix(e),s=this.coplanarPoint(ro).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zn=new Fi,Ih=new Ce(.5,.5),sr=new U,ki=class{constructor(e=new ln,t=new ln,n=new ln,s=new ln,r=new ln,a=new ln){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=tn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],x=r[8],v=r[9],m=r[10],d=r[11],w=r[12],E=r[13],S=r[14],R=r[15];if(s[0].setComponents(l-a,p-h,d-x,R-w).normalize(),s[1].setComponents(l+a,p+h,d+x,R+w).normalize(),s[2].setComponents(l+o,p+u,d+v,R+E).normalize(),s[3].setComponents(l-o,p-u,d-v,R-E).normalize(),n)s[4].setComponents(c,f,m,S).normalize(),s[5].setComponents(l-c,p-f,d-m,R-S).normalize();else if(s[4].setComponents(l-c,p-f,d-m,R-S).normalize(),t===tn)s[5].setComponents(l+c,p+f,d+m,R+S).normalize();else if(t===ps)s[5].setComponents(c,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(e){Zn.center.set(0,0,0);let t=Ih.distanceTo(e.center);return Zn.radius=.7071067811865476+t,Zn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sr.x=s.normal.x>0?e.max.x:e.min.x,sr.y=s.normal.y>0?e.max.y:e.min.y,sr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ni=class extends Dt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ss=class extends Dt{constructor(e,t,n=Xn,s,r,a,o=qt,c=qt,l,h=Li,u=1){if(h!==Li&&h!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ni(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bs=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Yt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ce:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,c=new ut;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(qe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(qe(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Es=class extends Yt{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_r=class extends Es{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zo(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var rr=new U,ao=new zo,oo=new zo,lo=new zo,xr=class extends Yt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(rr.subVectors(s[0],s[1]).add(s[0]),l=rr);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(rr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),ao.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,x,v,m),oo.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,x,v,m),lo.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(ao.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),oo.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),lo.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ao.calc(c),oo.calc(c),lo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bl(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Ph(i,e){let t=1-i;return t*t*e}function Lh(i,e){return 2*(1-i)*i*e}function Dh(i,e){return i*i*e}function hs(i,e,t,n){return Ph(i,e)+Lh(i,t)+Dh(i,n)}function Uh(i,e){let t=1-i;return t*t*t*e}function Nh(i,e){let t=1-i;return 3*t*t*i*e}function Fh(i,e){return 3*(1-i)*i*i*e}function Oh(i,e){return i*i*i*e}function us(i,e,t,n,s){return Uh(i,e)+Nh(i,t)+Fh(i,n)+Oh(i,s)}var vr=class extends Yt{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(us(e,s.x,r.x,a.x,o.x),us(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gi=class extends Yt{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(us(e,s.x,r.x,a.x,o.x),us(e,s.y,r.y,a.y,o.y),us(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yr=class extends Yt{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mr=class extends Yt{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sr=class extends Yt{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(hs(e,s.x,r.x,a.x),hs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends Yt{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(hs(e,s.x,r.x,a.x),hs(e,s.y,r.y,a.y),hs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},br=class extends Yt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(bl(o,c.x,l.x,h.x,u.x),bl(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},Bh=Object.freeze({__proto__:null,ArcCurve:_r,CatmullRomCurve3:xr,CubicBezierCurve:vr,CubicBezierCurve3:Gi,EllipseCurve:Es,LineCurve:yr,LineCurve3:Mr,QuadraticBezierCurve:Sr,QuadraticBezierCurve3:Ts,SplineCurve:br});var ii=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,p=[],x=[],v=[],m=[];for(let d=0;d<h;d++){let w=d*f-a;for(let E=0;E<l;E++){let S=E*u-r;x.push(S,-w,0),v.push(0,0,1),m.push(E/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let w=0;w<o;w++){let E=w+l*d,S=w+l*(d+1),R=w+1+l*(d+1),C=w+1+l*d;p.push(E,S,C),p.push(S,R,C)}this.setIndex(p),this.setAttribute("position",new zt(x,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ws=class i extends Vt{constructor(e=new Ts(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,c=new U,l=new Ce,h=new U,u=[],f=[],p=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(p,2));function v(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),w(),d()}function m(E){h=e.getPointAt(E/t,h);let S=a.normals[E],R=a.binormals[E];for(let C=0;C<=s;C++){let L=C/s*Math.PI*2,O=Math.sin(L),M=-Math.cos(L);c.x=M*S.x+O*R.x,c.y=M*S.y+O*R.y,c.z=M*S.z+O*R.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function d(){for(let E=1;E<=t;E++)for(let S=1;S<=s;S++){let R=(s+1)*(E-1)+(S-1),C=(s+1)*E+(S-1),L=(s+1)*E+S,O=(s+1)*(E-1)+S;x.push(R,C,O),x.push(C,L,O)}}function w(){for(let E=0;E<=t;E++)for(let S=0;S<=s;S++)l.x=E/t,l.y=S/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Bh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var En=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tn=class extends En{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Er=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tr=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ar(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var si=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wr=class extends si{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ho,endingEnd:ho}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uo:r=e,o=2*t-n;break;case fo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case uo:a=e,c=2*n-t;break;case fo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),v=x*x,m=v*x,d=-f*m+2*f*v-f*x,w=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*x+1,E=(-1-p)*m+(1.5+p)*v+.5*x,S=p*m-p*v;for(let R=0;R!==o;++R)r[R]=d*a[h+R]+w*a[l+R]+E*a[c+R]+S*a[u+R];return r}},Ar=class extends si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Cr=class extends si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ht=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ar(t,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ar(e.times,Array),values:ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ar(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ds:t=this.InterpolantFactoryMethodDiscrete;break;case hr:t=this.InterpolantFactoryMethodLinear;break;case or:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ds;case this.InterpolantFactoryMethodLinear:return hr;case this.InterpolantFactoryMethodSmooth:return or}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&zh(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===or,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,p=u+n;for(let x=0;x!==n;++x){let v=t[u+x];if(v!==t[f+x]||v!==t[p+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ht.prototype.ValueTypeName="";Ht.prototype.TimeBufferType=Float32Array;Ht.prototype.ValueBufferType=Float32Array;Ht.prototype.DefaultInterpolation=hr;var kn=class extends Ht{constructor(e,t,n){super(e,t,n)}};kn.prototype.ValueTypeName="bool";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=ds;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends Ht{constructor(e,t,n,s){super(e,t,n,s)}};Rr.prototype.ValueTypeName="color";var Ir=class extends Ht{constructor(e,t,n,s){super(e,t,n,s)}};Ir.prototype.ValueTypeName="number";var Pr=class extends si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)bn.slerpFlat(r,0,a,l-o,a,l,c);return r}},As=class extends Ht{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Pr(this.times,this.values,this.getValueSize(),e)}};As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends Ht{constructor(e,t,n){super(e,t,n)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=ds;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends Ht{constructor(e,t,n,s){super(e,t,n,s)}};Lr.prototype.ValueTypeName="vector";var Dr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],x=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},mc=new Dr,Ur=class{constructor(e){this.manager=e!==void 0?e:mc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var co=new ut,El=new U,Tl=new U,mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;El.setFromMatrixPosition(e.matrixWorld),t.position.copy(El),Tl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tl),t.updateMatrixWorld(),co.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(co,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(co)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Cs=class extends ys{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},go=class extends mo{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wi=class extends Nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new go}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fr=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vo="\\[\\]\\.:\\/",Vh=new RegExp("["+Vo+"]","g"),Ho="[^"+Vo+"]",Hh="[^"+Vo.replace("\\.","")+"]",kh=/((?:WC+[\/:])*)/.source.replace("WC",Ho),Gh=/(WCOD+)?/.source.replace("WCOD",Hh),Wh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ho),Xh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ho),qh=new RegExp("^"+kh+Gh+Wh+Xh+"$"),Yh=["material","materials","bones","map"],_o=class{constructor(e,t,n){let s=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vh,"")}static parseTrackName(e){let t=qh.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=_o;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Am=new Float32Array(1);var wl=new ut,Rs=class{constructor(e,t,n=0,s=1/0){this.ray=new _s(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Oi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wl),this}intersectObject(e,t=!0,n=[]){return xo(e,this,n,t),n.sort(Al),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xo(e[s],this,n,t);return n.sort(Al),n}};function Al(i,e){return i.distance-e.distance}function xo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)xo(r[a],e,t,!0)}}function ko(i,e,t,n){let s=Jh(n);switch(t){case Ro:return i*e;case Po:return i*e/s.components*s.byteLength;case ea:return i*e/s.components*s.byteLength;case Lo:return i*e*2/s.components*s.byteLength;case ta:return i*e*2/s.components*s.byteLength;case Io:return i*e*3/s.components*s.byteLength;case $t:return i*e*4/s.components*s.byteLength;case na:return i*e*4/s.components*s.byteLength;case Ds:case Us:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ns:case Fs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sa:case aa:return Math.max(i,16)*Math.max(e,8)/4;case ia:case ra:return Math.max(i,8)*Math.max(e,8)/2;case oa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ya:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ea:case Ta:case wa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Aa:case Ca:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ra:case Ia:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jh(i){switch(i){case an:case To:return{byteLength:1,components:1};case Xi:case wo:case qi:return{byteLength:2,components:1};case Qr:case jr:return{byteLength:2,components:4};case Xn:case Kr:case un:return{byteLength:4,components:1};case Ao:case Co:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zh(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<u.length;p++){let x=u[f],v=u[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let v=u[p];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Kh=`#ifdef USE_ALPHAHASH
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
#endif`,Au="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ru=`#ifdef USE_ENVMAP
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
#endif`,Vu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ju=`PhysicalMaterial material;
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
}`,Zu=`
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
gl_Position = projectionMatrix * mvPosition;`,Cd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rd=`#ifdef DITHERING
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
#endif`,Vd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hd=`#ifdef USE_SPECULARMAP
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
#endif`,Jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zd=`varying vec2 vUv;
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
}`,Cf=`uniform vec3 color;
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
}`,Rf=`uniform float rotation;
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
}`,ke={alphahash_fragment:Kh,alphahash_pars_fragment:Qh,alphamap_fragment:jh,alphamap_pars_fragment:eu,alphatest_fragment:tu,alphatest_pars_fragment:nu,aomap_fragment:iu,aomap_pars_fragment:su,batching_pars_vertex:ru,batching_vertex:au,begin_vertex:ou,beginnormal_vertex:lu,bsdfs:cu,iridescence_fragment:hu,bumpmap_pars_fragment:uu,clipping_planes_fragment:du,clipping_planes_pars_fragment:fu,clipping_planes_pars_vertex:pu,clipping_planes_vertex:mu,color_fragment:gu,color_pars_fragment:_u,color_pars_vertex:xu,color_vertex:vu,common:yu,cube_uv_reflection_fragment:Mu,defaultnormal_vertex:Su,displacementmap_pars_vertex:bu,displacementmap_vertex:Eu,emissivemap_fragment:Tu,emissivemap_pars_fragment:wu,colorspace_fragment:Au,colorspace_pars_fragment:Cu,envmap_fragment:Ru,envmap_common_pars_fragment:Iu,envmap_pars_fragment:Pu,envmap_pars_vertex:Lu,envmap_physical_pars_fragment:Gu,envmap_vertex:Du,fog_vertex:Uu,fog_pars_vertex:Nu,fog_fragment:Fu,fog_pars_fragment:Ou,gradientmap_pars_fragment:Bu,lightmap_pars_fragment:zu,lights_lambert_fragment:Vu,lights_lambert_pars_fragment:Hu,lights_pars_begin:ku,lights_toon_fragment:Wu,lights_toon_pars_fragment:Xu,lights_phong_fragment:qu,lights_phong_pars_fragment:Yu,lights_physical_fragment:Ju,lights_physical_pars_fragment:$u,lights_fragment_begin:Zu,lights_fragment_maps:Ku,lights_fragment_end:Qu,logdepthbuf_fragment:ju,logdepthbuf_pars_fragment:ed,logdepthbuf_pars_vertex:td,logdepthbuf_vertex:nd,map_fragment:id,map_pars_fragment:sd,map_particle_fragment:rd,map_particle_pars_fragment:ad,metalnessmap_fragment:od,metalnessmap_pars_fragment:ld,morphinstance_vertex:cd,morphcolor_vertex:hd,morphnormal_vertex:ud,morphtarget_pars_vertex:dd,morphtarget_vertex:fd,normal_fragment_begin:pd,normal_fragment_maps:md,normal_pars_fragment:gd,normal_pars_vertex:_d,normal_vertex:xd,normalmap_pars_fragment:vd,clearcoat_normal_fragment_begin:yd,clearcoat_normal_fragment_maps:Md,clearcoat_pars_fragment:Sd,iridescence_pars_fragment:bd,opaque_fragment:Ed,packing:Td,premultiplied_alpha_fragment:wd,project_vertex:Ad,dithering_fragment:Cd,dithering_pars_fragment:Rd,roughnessmap_fragment:Id,roughnessmap_pars_fragment:Pd,shadowmap_pars_fragment:Ld,shadowmap_pars_vertex:Dd,shadowmap_vertex:Ud,shadowmask_pars_fragment:Nd,skinbase_vertex:Fd,skinning_pars_vertex:Od,skinning_vertex:Bd,skinnormal_vertex:zd,specularmap_fragment:Vd,specularmap_pars_fragment:Hd,tonemapping_fragment:kd,tonemapping_pars_fragment:Gd,transmission_fragment:Wd,transmission_pars_fragment:Xd,uv_pars_fragment:qd,uv_pars_vertex:Yd,uv_vertex:Jd,worldpos_vertex:$d,background_vert:Zd,background_frag:Kd,backgroundCube_vert:Qd,backgroundCube_frag:jd,cube_vert:ef,cube_frag:tf,depth_vert:nf,depth_frag:sf,distanceRGBA_vert:rf,distanceRGBA_frag:af,equirect_vert:of,equirect_frag:lf,linedashed_vert:cf,linedashed_frag:hf,meshbasic_vert:uf,meshbasic_frag:df,meshlambert_vert:ff,meshlambert_frag:pf,meshmatcap_vert:mf,meshmatcap_frag:gf,meshnormal_vert:_f,meshnormal_frag:xf,meshphong_vert:vf,meshphong_frag:yf,meshphysical_vert:Mf,meshphysical_frag:Sf,meshtoon_vert:bf,meshtoon_frag:Ef,points_vert:Tf,points_frag:wf,shadow_vert:Af,shadow_frag:Cf,sprite_vert:Rf,sprite_frag:If},ue={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},dn={basic:{uniforms:At([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:At([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:At([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:At([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:At([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:At([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:At([ue.points,ue.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:At([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:At([ue.common,ue.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:At([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:At([ue.sprite,ue.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:At([ue.common,ue.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:At([ue.lights,ue.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};dn.physical={uniforms:At([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Pa={r:0,b:0,g:0},li=new sn,Pf=new ut;function Lf(i,e,t,n,s,r,a){let o=new Xe(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function x(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function v(E){let S=!1,R=x(E);R===null?d(o,c):R&&R.isColor&&(d(R,1),S=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,S){let R=x(S);R&&(R.isCubeTexture||R.mapping===Ps)?(h===void 0&&(h=new mt(new Hn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:oi(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Mt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,L,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),li.copy(S.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pf.makeRotationFromEuler(li)),h.material.toneMapped=Ze.getTransfer(R.colorSpace)!==st,(u!==R||f!==R.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new mt(new ii(2,2),new rn({name:"BackgroundMaterial",uniforms:oi(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(R.colorSpace)!==st,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=R,f=R.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function d(E,S){E.getRGB(Pa,Bo(i)),n.buffers.color.setClear(Pa.r,Pa.g,Pa.b,S,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),c=S,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,d(o,c)},render:v,addToRenderList:m,dispose:w}}function Df(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,P,z,G,Y){let $=!1,X=u(G,z,P);r!==X&&(r=X,l(r.object)),$=p(y,G,z,Y),$&&x(y,G,z,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(y,P,z,G),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,P,z){let G=z.wireframe===!0,Y=n[y.id];Y===void 0&&(Y={},n[y.id]=Y);let $=Y[P.id];$===void 0&&($={},Y[P.id]=$);let X=$[G];return X===void 0&&(X=f(c()),$[G]=X),X}function f(y){let P=[],z=[],G=[];for(let Y=0;Y<t;Y++)P[Y]=0,z[Y]=0,G[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:G,object:y,attributes:{},index:null}}function p(y,P,z,G){let Y=r.attributes,$=P.attributes,X=0,ne=z.getAttributes();for(let V in ne)if(ne[V].location>=0){let me=Y[V],Se=$[V];if(Se===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(Se=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(Se=y.instanceColor)),me===void 0||me.attribute!==Se||Se&&me.data!==Se.data)return!0;X++}return r.attributesNum!==X||r.index!==G}function x(y,P,z,G){let Y={},$=P.attributes,X=0,ne=z.getAttributes();for(let V in ne)if(ne[V].location>=0){let me=$[V];me===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(me=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(me=y.instanceColor));let Se={};Se.attribute=me,me&&me.data&&(Se.data=me.data),Y[V]=Se,X++}r.attributes=Y,r.attributesNum=X,r.index=G}function v(){let y=r.newAttributes;for(let P=0,z=y.length;P<z;P++)y[P]=0}function m(y){d(y,0)}function d(y,P){let z=r.newAttributes,G=r.enabledAttributes,Y=r.attributeDivisors;z[y]=1,G[y]===0&&(i.enableVertexAttribArray(y),G[y]=1),Y[y]!==P&&(i.vertexAttribDivisor(y,P),Y[y]=P)}function w(){let y=r.newAttributes,P=r.enabledAttributes;for(let z=0,G=P.length;z<G;z++)P[z]!==y[z]&&(i.disableVertexAttribArray(z),P[z]=0)}function E(y,P,z,G,Y,$,X){X===!0?i.vertexAttribIPointer(y,P,z,Y,$):i.vertexAttribPointer(y,P,z,G,Y,$)}function S(y,P,z,G){v();let Y=G.attributes,$=z.getAttributes(),X=P.defaultAttributeValues;for(let ne in $){let V=$[ne];if(V.location>=0){let oe=Y[ne];if(oe===void 0&&(ne==="instanceMatrix"&&y.instanceMatrix&&(oe=y.instanceMatrix),ne==="instanceColor"&&y.instanceColor&&(oe=y.instanceColor)),oe!==void 0){let me=oe.normalized,Se=oe.itemSize,Ge=e.get(oe);if(Ge===void 0)continue;let We=Ge.buffer,Ue=Ge.type,Je=Ge.bytesPerElement,q=Ue===i.INT||Ue===i.UNSIGNED_INT||oe.gpuType===Kr;if(oe.isInterleavedBufferAttribute){let K=oe.data,xe=K.stride,Le=oe.offset;if(K.isInstancedInterleavedBuffer){for(let Ee=0;Ee<V.locationSize;Ee++)d(V.location+Ee,K.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ee=0;Ee<V.locationSize;Ee++)m(V.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Ee=0;Ee<V.locationSize;Ee++)E(V.location+Ee,Se/V.locationSize,Ue,me,xe*Je,(Le+Se/V.locationSize*Ee)*Je,q)}else{if(oe.isInstancedBufferAttribute){for(let K=0;K<V.locationSize;K++)d(V.location+K,oe.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let K=0;K<V.locationSize;K++)m(V.location+K);i.bindBuffer(i.ARRAY_BUFFER,We);for(let K=0;K<V.locationSize;K++)E(V.location+K,Se/V.locationSize,Ue,me,Se*Je,Se/V.locationSize*K*Je,q)}}else if(X!==void 0){let me=X[ne];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(V.location,me);break;case 3:i.vertexAttrib3fv(V.location,me);break;case 4:i.vertexAttrib4fv(V.location,me);break;default:i.vertexAttrib1fv(V.location,me)}}}}w()}function R(){O();for(let y in n){let P=n[y];for(let z in P){let G=P[z];for(let Y in G)h(G[Y].object),delete G[Y];delete P[z]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let P=n[y.id];for(let z in P){let G=P[z];for(let Y in G)h(G[Y].object),delete G[Y];delete P[z]}delete n[y.id]}function L(y){for(let P in n){let z=n[P];if(z[y.id]===void 0)continue;let G=z[y.id];for(let Y in G)h(G[Y].object),delete G[Y];delete z[y.id]}}function O(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function Uf(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];t.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)a(l[x],h[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*f[v];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Nf(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==$t&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let O=L===qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==an&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==un&&!O)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:R,maxSamples:C}}function Ff(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ln,o=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let w=r?0:n,E=w*4,S=d.clippingState||null;c.value=S,S=h(x,f,E,p);for(let R=0;R!==E;++R)S[R]=t[R];d.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,x!==!0||m===null){let d=p+v*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let E=0,S=p;E!==v;++E,S+=4)a.copy(u[E]).applyMatrix4(w,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Of(i){let e=new WeakMap;function t(a,o){return o===Jr?a.mapping=ri:o===$r&&(a.mapping=ai),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Jr||o===$r)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new gr(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Zi=4,gc=[.125,.215,.35,.446,.526,.582],ui=20,Go=new Cs,_c=new Xe,Wo=null,Xo=0,qo=0,Yo=!1,hi=(1+Math.sqrt(5))/2,$i=1/hi,xc=[new U(-hi,$i,0),new U(hi,$i,0),new U(-$i,0,hi),new U($i,0,hi),new U(0,hi,-$i),new U(0,hi,$i),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Bf=new U,Qi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Bf}=r;Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wo,Xo,qo),this._renderer.xr.enabled=Yo,e.scissorTest=!1,La(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ri||e.mapping===ai?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:qi,format:$t,colorSpace:ti,depthBuffer:!1},s=vc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zf(r)),this._blurMaterial=Vf(r,e,t)}return s}_compileMaterial(e){let t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Go)}_sceneToCubeUV(e,t,n,s,r){let c=new wt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(_c),u.toneMapping=An,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Vn({name:"PMREM.Background",side:Mt,depthWrite:!1,depthTest:!1}),m=new mt(new Hn,v),d=!1,w=e.background;w?w.isColor&&(v.color.copy(w),e.background=null,d=!0):(v.color.copy(_c),d=!0);for(let E=0;E<6;E++){let S=E%3;S===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):S===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));let R=this._cubeSize;La(s,S*R,E>2?R:0,R,R),u.setRenderTarget(s),d&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ri||e.mapping===ai;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new mt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;La(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Go)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=xc[(s-r-1)%xc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new mt(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ui-1),v=r/x,m=isFinite(r)?1+Math.floor(h*v):ui;m>ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ui}`);let d=[],w=0;for(let L=0;L<ui;++L){let O=L/v,M=Math.exp(-O*O/2);d.push(M),L===0?w+=M:L<m&&(w+=2*M)}for(let L=0;L<d.length;L++)d[L]=d[L]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:E}=this;f.dTheta.value=x,f.mipInt.value=E-n;let S=this._sizeLods[s],R=3*S*(s>E-Zi?s-E+Zi:0),C=4*(this._cubeSize-S);La(t,R,C,3*S,2*S),c.setRenderTarget(t),c.render(u,Go)}};function zf(i){let e=[],t=[],n=[],s=i,r=i-Zi+1+gc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Zi?c=gc[a-i+Zi-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,v=3,m=2,d=1,w=new Float32Array(v*x*p),E=new Float32Array(m*x*p),S=new Float32Array(d*x*p);for(let C=0;C<p;C++){let L=C%3*2/3-1,O=C>2?0:-1,M=[L,O,0,L+2/3,O,0,L+2/3,O+1,0,L,O,0,L+2/3,O+1,0,L,O+1,0];w.set(M,v*x*C),E.set(f,m*x*C);let y=[C,C,C,C,C,C];S.set(y,d*x*C)}let R=new Vt;R.setAttribute("position",new yt(w,v)),R.setAttribute("uv",new yt(E,m)),R.setAttribute("faceIndex",new yt(S,d)),e.push(R),s>Zi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vc(i,e,t){let n=new cn(i,e,t);return n.texture.mapping=Ps,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function La(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Vf(i,e,t){let n=new Float32Array(ui),s=new U(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:il(),fragmentShader:`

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
	`}function Hf(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Jr||c===$r,h=c===ri||c===ai;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Qi(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Qi(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function kf(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ui("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Gf(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(u){let f=[],p=u.index,x=u.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let E=0,S=w.length;E<S;E+=3){let R=w[E+0],C=w[E+1],L=w[E+2];f.push(R,C,C,L,L,R)}}else if(x!==void 0){let w=x.array;v=x.version;for(let E=0,S=w.length/3-1;E<S;E+=3){let R=E+0,C=E+1,L=E+2;f.push(R,C,C,L,L,R)}}else return;let m=new(Oo(f)?vs:xs)(f,1);m.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Wf(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function l(f,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,f*a,x),t.update(p,n,x))}function h(f,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];t.update(m,n,1)}function u(f,p,x,v){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,x);let d=0;for(let w=0;w<x;w++)d+=p[w]*v[w];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Xf(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qf(i,e,t){let n=new WeakMap,s=new dt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let M=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],E=0;p===!0&&(E=1),x===!0&&(E=2),v===!0&&(E=3);let S=o.attributes.position.count*E,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let C=new Float32Array(S*R*4*u),L=new gs(C,S,R,u);L.type=un,L.needsUpdate=!0;let O=E*4;for(let y=0;y<u;y++){let P=m[y],z=d[y],G=w[y],Y=S*R*4*y;for(let $=0;$<P.count;$++){let X=$*O;p===!0&&(s.fromBufferAttribute(P,$),C[Y+X+0]=s.x,C[Y+X+1]=s.y,C[Y+X+2]=s.z,C[Y+X+3]=0),x===!0&&(s.fromBufferAttribute(z,$),C[Y+X+4]=s.x,C[Y+X+5]=s.y,C[Y+X+6]=s.z,C[Y+X+7]=0),v===!0&&(s.fromBufferAttribute(G,$),C[Y+X+8]=s.x,C[Y+X+9]=s.y,C[Y+X+10]=s.z,C[Y+X+11]=G.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new Ce(S,R)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Yf(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Vc=new Dt,Sc=new Ss(1,1),Hc=new gs,kc=new pr,Gc=new Ms,bc=[],Ec=[],Tc=new Float32Array(16),wc=new Float32Array(9),Ac=new Float32Array(4);function ji(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bc[s];if(r===void 0&&(r=new Float32Array(s),bc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Na(i,e){let t=Ec[e];t===void 0&&(t=new Int32Array(e),Ec[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Jf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $f(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),xt(t,e)}}function Zf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),xt(t,e)}}function Kf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),xt(t,e)}}function Qf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;Ac.set(n),i.uniformMatrix2fv(this.addr,!1,Ac),xt(t,n)}}function jf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;wc.set(n),i.uniformMatrix3fv(this.addr,!1,wc),xt(t,n)}}function ep(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;Tc.set(n),i.uniformMatrix4fv(this.addr,!1,Tc),xt(t,n)}}function tp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),xt(t,e)}}function ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),xt(t,e)}}function sp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),xt(t,e)}}function rp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ap(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),xt(t,e)}}function op(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),xt(t,e)}}function lp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),xt(t,e)}}function cp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sc.compareFunction=Uo,r=Sc):r=Vc,t.setTexture2D(e||r,s)}function hp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kc,s)}function up(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Gc,s)}function dp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hc,s)}function fp(i){switch(i){case 5126:return Jf;case 35664:return $f;case 35665:return Zf;case 35666:return Kf;case 35674:return Qf;case 35675:return jf;case 35676:return ep;case 5124:case 35670:return tp;case 35667:case 35671:return np;case 35668:case 35672:return ip;case 35669:case 35673:return sp;case 5125:return rp;case 36294:return ap;case 36295:return op;case 36296:return lp;case 35678:case 36198:case 36298:case 36306:case 35682:return cp;case 35679:case 36299:case 36307:return hp;case 35680:case 36300:case 36308:case 36293:return up;case 36289:case 36303:case 36311:case 36292:return dp}}function pp(i,e){i.uniform1fv(this.addr,e)}function mp(i,e){let t=ji(e,this.size,2);i.uniform2fv(this.addr,t)}function gp(i,e){let t=ji(e,this.size,3);i.uniform3fv(this.addr,t)}function _p(i,e){let t=ji(e,this.size,4);i.uniform4fv(this.addr,t)}function xp(i,e){let t=ji(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function vp(i,e){let t=ji(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yp(i,e){let t=ji(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Mp(i,e){i.uniform1iv(this.addr,e)}function Sp(i,e){i.uniform2iv(this.addr,e)}function bp(i,e){i.uniform3iv(this.addr,e)}function Ep(i,e){i.uniform4iv(this.addr,e)}function Tp(i,e){i.uniform1uiv(this.addr,e)}function wp(i,e){i.uniform2uiv(this.addr,e)}function Ap(i,e){i.uniform3uiv(this.addr,e)}function Cp(i,e){i.uniform4uiv(this.addr,e)}function Rp(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Vc,r[a])}function Ip(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kc,r[a])}function Pp(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Gc,r[a])}function Lp(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hc,r[a])}function Dp(i){switch(i){case 5126:return pp;case 35664:return mp;case 35665:return gp;case 35666:return _p;case 35674:return xp;case 35675:return vp;case 35676:return yp;case 5124:case 35670:return Mp;case 35667:case 35671:return Sp;case 35668:case 35672:return bp;case 35669:case 35673:return Ep;case 5125:return Tp;case 36294:return wp;case 36295:return Ap;case 36296:return Cp;case 35678:case 36198:case 36298:case 36306:case 35682:return Rp;case 35679:case 36299:case 36307:return Ip;case 35680:case 36300:case 36308:case 36293:return Pp;case 36289:case 36303:case 36311:case 36292:return Lp}}var $o=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fp(t.type)}},Zo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dp(t.type)}},Ko=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Jo=/(\w+)(\])?(\[|\.)?/g;function Cc(i,e){i.seq.push(e),i.map[e.id]=e}function Up(i,e,t){let n=i.name,s=n.length;for(Jo.lastIndex=0;;){let r=Jo.exec(n),a=Jo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Cc(t,l===void 0?new $o(o,i,e):new Zo(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ko(o),Cc(t,u)),t=u}}}var Ki=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Up(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Rc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Np=37297,Fp=0;function Op(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ic=new He;function Bp(i){Ze._getMatrix(Ic,Ze.workingColorSpace,i);let e=`mat3( ${Ic.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case fs:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Pc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Op(i.getShaderSource(e),o)}else return r}function zp(i,e){let t=Bp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vp(i,e){let t;switch(e){case Jl:t="Linear";break;case $l:t="Reinhard";break;case Zl:t="Cineon";break;case Kl:t="ACESFilmic";break;case jl:t="AgX";break;case Yr:t="Neutral";break;case Ql:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Da=new U;function Hp(){Ze.getLuminanceCoefficients(Da);let i=Da.x.toFixed(4),e=Da.y.toFixed(4),t=Da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function Gp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Bs(i){return i!==""}function Lc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Xp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(i){return i.replace(Xp,Yp)}var qp=new Map;function Yp(i,e){let t=ke[e];if(t===void 0){let n=qp.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qo(t)}var Jp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uc(i){return i.replace(Jp,$p)}function $p(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Zp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Or?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hn&&(e="SHADOWMAP_TYPE_VSM"),e}function Kp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ri:case ai:e="ENVMAP_TYPE_CUBE";break;case Ps:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qp(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ai&&(e="ENVMAP_MODE_REFRACTION"),e}function jp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bo:e="ENVMAP_BLENDING_MULTIPLY";break;case ql:e="ENVMAP_BLENDING_MIX";break;case Yl:e="ENVMAP_BLENDING_ADD";break}return e}function em(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tm(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Zp(t),l=Kp(t),h=Qp(t),u=jp(t),f=em(t),p=kp(t),x=Gp(r),v=s.createProgram(),m,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Bs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Bs).join(`
`),d.length>0&&(d+=`
`)):(m=[Nc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),d=[Nc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?ke.tonemapping_pars_fragment:"",t.toneMapping!==An?Vp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,zp("linearToOutputTexel",t.outputColorSpace),Hp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bs).join(`
`)),a=Qo(a),a=Lc(a,t),a=Dc(a,t),o=Qo(o),o=Lc(o,t),o=Dc(o,t),a=Uc(a),o=Uc(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===No?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===No?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let E=w+m+a,S=w+d+o,R=Rc(s,s.VERTEX_SHADER,E),C=Rc(s,s.FRAGMENT_SHADER,S);s.attachShader(v,R),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(P){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(v)||"",G=s.getShaderInfoLog(R)||"",Y=s.getShaderInfoLog(C)||"",$=z.trim(),X=G.trim(),ne=Y.trim(),V=!0,oe=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,C);else{let me=Pc(s,R,"vertex"),Se=Pc(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+$+`
`+me+`
`+Se)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(X===""||ne==="")&&(oe=!1);oe&&(P.diagnostics={runnable:V,programLog:$,vertexShader:{log:X,prefix:m},fragmentShader:{log:ne,prefix:d}})}s.deleteShader(R),s.deleteShader(C),O=new Ki(s,v),M=Wp(s,v)}let O;this.getUniforms=function(){return O===void 0&&L(this),O};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Np)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fp++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=C,this}var nm=0,jo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new el(e),t.set(e,n)),n}},el=class{constructor(e){this.id=nm++,this.code=e,this.usedTimes=0}};function im(i,e,t,n,s,r,a){let o=new Oi,c=new jo,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,P,z,G){let Y=z.fog,$=G.geometry,X=M.isMeshStandardMaterial?z.environment:null,ne=(M.isMeshStandardMaterial?t:e).get(M.envMap||X),V=ne&&ne.mapping===Ps?ne.image.height:null,oe=x[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let me=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Se=me!==void 0?me.length:0,Ge=0;$.morphAttributes.position!==void 0&&(Ge=1),$.morphAttributes.normal!==void 0&&(Ge=2),$.morphAttributes.color!==void 0&&(Ge=3);let We,Ue,Je,q;if(oe){let $e=dn[oe];We=$e.vertexShader,Ue=$e.fragmentShader}else We=M.vertexShader,Ue=M.fragmentShader,c.update(M),Je=c.getVertexShaderID(M),q=c.getFragmentShaderID(M);let K=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Le=G.isInstancedMesh===!0,Ee=G.isBatchedMesh===!0,Ye=!!M.map,et=!!M.matcap,T=!!ne,Fe=!!M.aoMap,Oe=!!M.lightMap,De=!!M.bumpMap,ce=!!M.normalMap,tt=!!M.displacementMap,ye=!!M.emissiveMap,Ve=!!M.metalnessMap,ft=!!M.roughnessMap,at=M.anisotropy>0,b=M.clearcoat>0,_=M.dispersion>0,B=M.iridescence>0,W=M.sheen>0,Z=M.transmission>0,H=at&&!!M.anisotropyMap,Te=b&&!!M.clearcoatMap,se=b&&!!M.clearcoatNormalMap,ve=b&&!!M.clearcoatRoughnessMap,be=B&&!!M.iridescenceMap,ee=B&&!!M.iridescenceThicknessMap,de=W&&!!M.sheenColorMap,Ae=W&&!!M.sheenRoughnessMap,Me=!!M.specularMap,he=!!M.specularColorMap,Be=!!M.specularIntensityMap,I=Z&&!!M.transmissionMap,te=Z&&!!M.thicknessMap,re=!!M.gradientMap,_e=!!M.alphaMap,j=M.alphaTest>0,J=!!M.alphaHash,ge=!!M.extensions,ze=An;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ze=i.toneMapping);let nt={shaderID:oe,shaderType:M.type,shaderName:M.name,vertexShader:We,fragmentShader:Ue,defines:M.defines,customVertexShaderID:Je,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ee,batchingColor:Ee&&G._colorsTexture!==null,instancing:Le,instancingColor:Le&&G.instanceColor!==null,instancingMorph:Le&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ti,alphaToCoverage:!!M.alphaToCoverage,map:Ye,matcap:et,envMap:T,envMapMode:T&&ne.mapping,envMapCubeUVHeight:V,aoMap:Fe,lightMap:Oe,bumpMap:De,normalMap:ce,displacementMap:f&&tt,emissiveMap:ye,normalMapObjectSpace:ce&&M.normalMapType===ic,normalMapTangentSpace:ce&&M.normalMapType===Do,metalnessMap:Ve,roughnessMap:ft,anisotropy:at,anisotropyMap:H,clearcoat:b,clearcoatMap:Te,clearcoatNormalMap:se,clearcoatRoughnessMap:ve,dispersion:_,iridescence:B,iridescenceMap:be,iridescenceThicknessMap:ee,sheen:W,sheenColorMap:de,sheenRoughnessMap:Ae,specularMap:Me,specularColorMap:he,specularIntensityMap:Be,transmission:Z,transmissionMap:I,thicknessMap:te,gradientMap:re,opaque:M.transparent===!1&&M.blending===Qn&&M.alphaToCoverage===!1,alphaMap:_e,alphaTest:j,alphaHash:J,combine:M.combine,mapUv:Ye&&v(M.map.channel),aoMapUv:Fe&&v(M.aoMap.channel),lightMapUv:Oe&&v(M.lightMap.channel),bumpMapUv:De&&v(M.bumpMap.channel),normalMapUv:ce&&v(M.normalMap.channel),displacementMapUv:tt&&v(M.displacementMap.channel),emissiveMapUv:ye&&v(M.emissiveMap.channel),metalnessMapUv:Ve&&v(M.metalnessMap.channel),roughnessMapUv:ft&&v(M.roughnessMap.channel),anisotropyMapUv:H&&v(M.anisotropyMap.channel),clearcoatMapUv:Te&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:de&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(M.sheenRoughnessMap.channel),specularMapUv:Me&&v(M.specularMap.channel),specularColorMapUv:he&&v(M.specularColorMap.channel),specularIntensityMapUv:Be&&v(M.specularIntensityMap.channel),transmissionMapUv:I&&v(M.transmissionMap.channel),thicknessMapUv:te&&v(M.thicknessMap.channel),alphaMapUv:_e&&v(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ce||at),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!$.attributes.uv&&(Ye||_e),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:G.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ge,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:Ye&&M.map.isVideoTexture===!0&&Ze.getTransfer(M.map.colorSpace)===st,decodeVideoTextureEmissive:ye&&M.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(M.emissiveMap.colorSpace)===st,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Jt,flipSided:M.side===Mt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ge&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&M.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function d(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)y.push(P),y.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(w(y,M),E(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function w(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function E(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function S(M){let y=x[M.type],P;if(y){let z=dn[y];P=pc.clone(z.uniforms)}else P=M.uniforms;return P}function R(M,y){let P;for(let z=0,G=h.length;z<G;z++){let Y=h[z];if(Y.cacheKey===y){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new tm(i,y,M,r),h.push(P)),P}function C(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function L(M){c.remove(M)}function O(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:R,releaseProgram:C,releaseShaderCache:L,programs:h,dispose:O}}function sm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Fc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Oc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,p,x,v,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=v,d.group=m),e++,d}function o(u,f,p,x,v,m){let d=a(u,f,p,x,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(u,f,p,x,v,m){let d=a(u,f,p,x,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||rm),n.length>1&&n.sort(f||Fc),s.length>1&&s.sort(f||Fc)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function am(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Oc,i.set(n,[a])):s>=r.length?(a=new Oc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function om(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Xe};break;case"SpotLight":t={position:new U,direction:new U,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function lm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cm=0;function hm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function um(i){let e=new om,t=lm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new ut,a=new ut;function o(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,x=0,v=0,m=0,d=0,w=0,E=0,S=0,R=0,C=0,L=0;l.sort(hm);for(let M=0,y=l.length;M<y;M++){let P=l[M],z=P.color,G=P.intensity,Y=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*G,u+=z.g*G,f+=z.b*G;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],G);L++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,V=t.get(P);V.shadowIntensity=ne.intensity,V.shadowBias=ne.bias,V.shadowNormalBias=ne.normalBias,V.shadowRadius=ne.radius,V.shadowMapSize=ne.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=P.shadow.matrix,w++}n.directional[p]=X,p++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(z).multiplyScalar(G),X.distance=Y,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[v]=X;let ne=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,ne.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=ne.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=ne.intensity,V.shadowBias=ne.bias,V.shadowNormalBias=ne.normalBias,V.shadowRadius=ne.radius,V.shadowMapSize=ne.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=$,S++}v++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(z).multiplyScalar(G),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=X,m++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let ne=P.shadow,V=t.get(P);V.shadowIntensity=ne.intensity,V.shadowBias=ne.bias,V.shadowNormalBias=ne.normalBias,V.shadowRadius=ne.radius,V.shadowMapSize=ne.mapSize,V.shadowCameraNear=ne.camera.near,V.shadowCameraFar=ne.camera.far,n.pointShadow[x]=V,n.pointShadowMap[x]=$,n.pointShadowMatrix[x]=P.shadow.matrix,E++}n.point[x]=X,x++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(G),X.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[d]=X,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let O=n.hash;(O.directionalLength!==p||O.pointLength!==x||O.spotLength!==v||O.rectAreaLength!==m||O.hemiLength!==d||O.numDirectionalShadows!==w||O.numPointShadows!==E||O.numSpotShadows!==S||O.numSpotMaps!==R||O.numLightProbes!==L)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=S+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=L,O.directionalLength=p,O.pointLength=x,O.spotLength=v,O.rectAreaLength=m,O.hemiLength=d,O.numDirectionalShadows=w,O.numPointShadows=E,O.numSpotShadows=S,O.numSpotMaps=R,O.numLightProbes=L,n.version=cm++)}function c(l,h){let u=0,f=0,p=0,x=0,v=0,m=h.matrixWorldInverse;for(let d=0,w=l.length;d<w;d++){let E=l[d];if(E.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(E.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let S=n.hemi[v];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Bc(i){let e=new um(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function dm(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Bc(i),e.set(s,[o])):r>=a.length?(o=new Bc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var fm=`void main() {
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
}`;function mm(i,e,t){let n=new ki,s=new Ce,r=new Ce,a=new dt,o=new Er({depthPacking:nc}),c=new Tr,l={},h=t.maxTextureSize,u={[Xt]:Mt,[Mt]:Xt,[Jt]:Jt},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:fm,fragmentShader:pm}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Vt;x.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new mt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let d=this.type;this.render=function(C,L,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(wn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let G=d!==hn&&this.type===hn,Y=d===hn&&this.type!==hn;for(let $=0,X=C.length;$<X;$++){let ne=C[$],V=ne.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let oe=V.getFrameExtents();if(s.multiply(oe),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,V.mapSize.y=r.y)),V.map===null||G===!0||Y===!0){let Se=this.type!==hn?{minFilter:qt,magFilter:qt}:{};V.map!==null&&V.map.dispose(),V.map=new cn(s.x,s.y,Se),V.map.texture.name=ne.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let me=V.getViewportCount();for(let Se=0;Se<me;Se++){let Ge=V.getViewport(Se);a.set(r.x*Ge.x,r.y*Ge.y,r.x*Ge.z,r.y*Ge.w),z.viewport(a),V.updateMatrices(ne,Se),n=V.getFrustum(),S(L,O,V.camera,ne,this.type)}V.isPointLightShadow!==!0&&this.type===hn&&w(V,O),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,P)};function w(C,L){let O=e.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new cn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(L,null,O,f,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(L,null,O,p,v,null)}function E(C,L,O,M){let y=null,P=O.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)y=P;else if(y=O.isPointLight===!0?c:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let z=y.uuid,G=L.uuid,Y=l[z];Y===void 0&&(Y={},l[z]=Y);let $=Y[G];$===void 0&&($=y.clone(),Y[G]=$,L.addEventListener("dispose",R)),y=$}if(y.visible=L.visible,y.wireframe=L.wireframe,M===hn?y.side=L.shadowSide!==null?L.shadowSide:L.side:y.side=L.shadowSide!==null?L.shadowSide:u[L.side],y.alphaMap=L.alphaMap,y.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,y.map=L.map,y.clipShadows=L.clipShadows,y.clippingPlanes=L.clippingPlanes,y.clipIntersection=L.clipIntersection,y.displacementMap=L.displacementMap,y.displacementScale=L.displacementScale,y.displacementBias=L.displacementBias,y.wireframeLinewidth=L.wireframeLinewidth,y.linewidth=L.linewidth,O.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let z=i.properties.get(y);z.light=O}return y}function S(C,L,O,M,y){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===hn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,C.matrixWorld);let G=e.update(C),Y=C.material;if(Array.isArray(Y)){let $=G.groups;for(let X=0,ne=$.length;X<ne;X++){let V=$[X],oe=Y[V.materialIndex];if(oe&&oe.visible){let me=E(C,oe,M,y);C.onBeforeShadow(i,C,L,O,G,me,V),i.renderBufferDirect(O,null,G,me,C,V),C.onAfterShadow(i,C,L,O,G,me,V)}}}else if(Y.visible){let $=E(C,Y,M,y);C.onBeforeShadow(i,C,L,O,G,$,null),i.renderBufferDirect(O,null,G,$,C,null),C.onAfterShadow(i,C,L,O,G,$,null)}}let z=C.children;for(let G=0,Y=z.length;G<Y;G++)S(z[G],L,O,M,y)}function R(C){C.target.removeEventListener("dispose",R);for(let O in l){let M=l[O],y=C.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var gm={[Vr]:Hr,[kr]:Xr,[Gr]:qr,[jn]:Wr,[Hr]:Vr,[Xr]:kr,[qr]:Gr,[Wr]:jn};function _m(i,e){function t(){let I=!1,te=new dt,re=null,_e=new dt(0,0,0,0);return{setMask:function(j){re!==j&&!I&&(i.colorMask(j,j,j,j),re=j)},setLocked:function(j){I=j},setClear:function(j,J,ge,ze,nt){nt===!0&&(j*=ze,J*=ze,ge*=ze),te.set(j,J,ge,ze),_e.equals(te)===!1&&(i.clearColor(j,J,ge,ze),_e.copy(te))},reset:function(){I=!1,re=null,_e.set(-1,0,0,0)}}}function n(){let I=!1,te=!1,re=null,_e=null,j=null;return{setReversed:function(J){if(te!==J){let ge=e.get("EXT_clip_control");J?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),te=J;let ze=j;j=null,this.setClear(ze)}},getReversed:function(){return te},setTest:function(J){J?K(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(J){re!==J&&!I&&(i.depthMask(J),re=J)},setFunc:function(J){if(te&&(J=gm[J]),_e!==J){switch(J){case Vr:i.depthFunc(i.NEVER);break;case Hr:i.depthFunc(i.ALWAYS);break;case kr:i.depthFunc(i.LESS);break;case jn:i.depthFunc(i.LEQUAL);break;case Gr:i.depthFunc(i.EQUAL);break;case Wr:i.depthFunc(i.GEQUAL);break;case Xr:i.depthFunc(i.GREATER);break;case qr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=J}},setLocked:function(J){I=J},setClear:function(J){j!==J&&(te&&(J=1-J),i.clearDepth(J),j=J)},reset:function(){I=!1,re=null,_e=null,j=null,te=!1}}}function s(){let I=!1,te=null,re=null,_e=null,j=null,J=null,ge=null,ze=null,nt=null;return{setTest:function($e){I||($e?K(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function($e){te!==$e&&!I&&(i.stencilMask($e),te=$e)},setFunc:function($e,St,gt){(re!==$e||_e!==St||j!==gt)&&(i.stencilFunc($e,St,gt),re=$e,_e=St,j=gt)},setOp:function($e,St,gt){(J!==$e||ge!==St||ze!==gt)&&(i.stencilOp($e,St,gt),J=$e,ge=St,ze=gt)},setLocked:function($e){I=$e},setClear:function($e){nt!==$e&&(i.clearStencil($e),nt=$e)},reset:function(){I=!1,te=null,re=null,_e=null,j=null,J=null,ge=null,ze=null,nt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],x=null,v=!1,m=null,d=null,w=null,E=null,S=null,R=null,C=null,L=new Xe(0,0,0),O=0,M=!1,y=null,P=null,z=null,G=null,Y=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ne=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=ne>=1):V.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=ne>=2);let oe=null,me={},Se=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),We=new dt().fromArray(Se),Ue=new dt().fromArray(Ge);function Je(I,te,re,_e){let j=new Uint8Array(4),J=i.createTexture();i.bindTexture(I,J),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<re;ge++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(te+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return J}let q={};q[i.TEXTURE_2D]=Je(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(jn),De(!1),ce(vo),K(i.CULL_FACE),Fe(wn);function K(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function xe(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Le(I,te){return u[I]!==te?(i.bindFramebuffer(I,te),u[I]=te,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=te),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Ee(I,te){let re=p,_e=!1;if(I){re=f.get(te),re===void 0&&(re=[],f.set(te,re));let j=I.textures;if(re.length!==j.length||re[0]!==i.COLOR_ATTACHMENT0){for(let J=0,ge=j.length;J<ge;J++)re[J]=i.COLOR_ATTACHMENT0+J;re.length=j.length,_e=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,_e=!0);_e&&i.drawBuffers(re)}function Ye(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let et={[On]:i.FUNC_ADD,[Il]:i.FUNC_SUBTRACT,[Pl]:i.FUNC_REVERSE_SUBTRACT};et[Ll]=i.MIN,et[Dl]=i.MAX;let T={[Ul]:i.ZERO,[zr]:i.ONE,[Nl]:i.SRC_COLOR,[lr]:i.SRC_ALPHA,[Hl]:i.SRC_ALPHA_SATURATE,[zl]:i.DST_COLOR,[Ol]:i.DST_ALPHA,[Fl]:i.ONE_MINUS_SRC_COLOR,[Pi]:i.ONE_MINUS_SRC_ALPHA,[Vl]:i.ONE_MINUS_DST_COLOR,[Bl]:i.ONE_MINUS_DST_ALPHA,[kl]:i.CONSTANT_COLOR,[Gl]:i.ONE_MINUS_CONSTANT_COLOR,[Wl]:i.CONSTANT_ALPHA,[Xl]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(I,te,re,_e,j,J,ge,ze,nt,$e){if(I===wn){v===!0&&(xe(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),I!==Br){if(I!==m||$e!==M){if((d!==On||S!==On)&&(i.blendEquation(i.FUNC_ADD),d=On,S=On),$e)switch(I){case Qn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Is:i.blendFunc(i.ONE,i.ONE);break;case Mo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case So:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case So:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}w=null,E=null,R=null,C=null,L.set(0,0,0),O=0,m=I,M=$e}return}j=j||te,J=J||re,ge=ge||_e,(te!==d||j!==S)&&(i.blendEquationSeparate(et[te],et[j]),d=te,S=j),(re!==w||_e!==E||J!==R||ge!==C)&&(i.blendFuncSeparate(T[re],T[_e],T[J],T[ge]),w=re,E=_e,R=J,C=ge),(ze.equals(L)===!1||nt!==O)&&(i.blendColor(ze.r,ze.g,ze.b,nt),L.copy(ze),O=nt),m=I,M=!1}function Oe(I,te){I.side===Jt?xe(i.CULL_FACE):K(i.CULL_FACE);let re=I.side===Mt;te&&(re=!re),De(re),I.blending===Qn&&I.transparent===!1?Fe(wn):Fe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let _e=I.stencilWrite;o.setTest(_e),_e&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ye(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(I){y!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),y=I)}function ce(I){I!==Cl?(K(i.CULL_FACE),I!==P&&(I===vo?i.cullFace(i.BACK):I===Rl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),P=I}function tt(I){I!==z&&(X&&i.lineWidth(I),z=I)}function ye(I,te,re){I?(K(i.POLYGON_OFFSET_FILL),(G!==te||Y!==re)&&(i.polygonOffset(te,re),G=te,Y=re)):xe(i.POLYGON_OFFSET_FILL)}function Ve(I){I?K(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function ft(I){I===void 0&&(I=i.TEXTURE0+$-1),oe!==I&&(i.activeTexture(I),oe=I)}function at(I,te,re){re===void 0&&(oe===null?re=i.TEXTURE0+$-1:re=oe);let _e=me[re];_e===void 0&&(_e={type:void 0,texture:void 0},me[re]=_e),(_e.type!==I||_e.texture!==te)&&(oe!==re&&(i.activeTexture(re),oe=re),i.bindTexture(I,te||q[I]),_e.type=I,_e.texture=te)}function b(){let I=me[oe];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function W(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ve(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ee(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function de(I){We.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),We.copy(I))}function Ae(I){Ue.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Ue.copy(I))}function Me(I,te){let re=l.get(te);re===void 0&&(re=new WeakMap,l.set(te,re));let _e=re.get(I);_e===void 0&&(_e=i.getUniformBlockIndex(te,I.name),re.set(I,_e))}function he(I,te){let _e=l.get(te).get(I);c.get(te)!==_e&&(i.uniformBlockBinding(te,_e,I.__bindingPointIndex),c.set(te,_e))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},oe=null,me={},u={},f=new WeakMap,p=[],x=null,v=!1,m=null,d=null,w=null,E=null,S=null,R=null,C=null,L=new Xe(0,0,0),O=0,M=!1,y=null,P=null,z=null,G=null,Y=null,We.set(0,0,i.canvas.width,i.canvas.height),Ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:xe,bindFramebuffer:Le,drawBuffers:Ee,useProgram:Ye,setBlending:Fe,setMaterial:Oe,setFlipSided:De,setCullFace:ce,setLineWidth:tt,setPolygonOffset:ye,setScissorTest:Ve,activeTexture:ft,bindTexture:at,unbindTexture:b,compressedTexImage2D:_,compressedTexImage3D:B,texImage2D:be,texImage3D:ee,updateUBOMapping:Me,uniformBlockBinding:he,texStorage2D:se,texStorage3D:ve,texSubImage2D:W,texSubImage3D:Z,compressedTexSubImage2D:H,compressedTexSubImage3D:Te,scissor:de,viewport:Ae,reset:Be}}function xm(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(b,_){return p?new OffscreenCanvas(b,_):ms("canvas")}function v(b,_,B){let W=1,Z=at(b);if((Z.width>B||Z.height>B)&&(W=B/Math.max(Z.width,Z.height)),W<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let H=Math.floor(W*Z.width),Te=Math.floor(W*Z.height);u===void 0&&(u=x(H,Te));let se=_?x(H,Te):u;return se.width=H,se.height=Te,se.getContext("2d").drawImage(b,0,0,H,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+H+"x"+Te+")."),se}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),b;return b}function m(b){return b.generateMipmaps}function d(b){i.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(b,_,B,W,Z=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let H=_;if(_===i.RED&&(B===i.FLOAT&&(H=i.R32F),B===i.HALF_FLOAT&&(H=i.R16F),B===i.UNSIGNED_BYTE&&(H=i.R8)),_===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.R8UI),B===i.UNSIGNED_SHORT&&(H=i.R16UI),B===i.UNSIGNED_INT&&(H=i.R32UI),B===i.BYTE&&(H=i.R8I),B===i.SHORT&&(H=i.R16I),B===i.INT&&(H=i.R32I)),_===i.RG&&(B===i.FLOAT&&(H=i.RG32F),B===i.HALF_FLOAT&&(H=i.RG16F),B===i.UNSIGNED_BYTE&&(H=i.RG8)),_===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.RG8UI),B===i.UNSIGNED_SHORT&&(H=i.RG16UI),B===i.UNSIGNED_INT&&(H=i.RG32UI),B===i.BYTE&&(H=i.RG8I),B===i.SHORT&&(H=i.RG16I),B===i.INT&&(H=i.RG32I)),_===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.RGB8UI),B===i.UNSIGNED_SHORT&&(H=i.RGB16UI),B===i.UNSIGNED_INT&&(H=i.RGB32UI),B===i.BYTE&&(H=i.RGB8I),B===i.SHORT&&(H=i.RGB16I),B===i.INT&&(H=i.RGB32I)),_===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),B===i.UNSIGNED_INT&&(H=i.RGBA32UI),B===i.BYTE&&(H=i.RGBA8I),B===i.SHORT&&(H=i.RGBA16I),B===i.INT&&(H=i.RGBA32I)),_===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),_===i.RGBA){let Te=Z?fs:Ze.getTransfer(W);B===i.FLOAT&&(H=i.RGBA32F),B===i.HALF_FLOAT&&(H=i.RGBA16F),B===i.UNSIGNED_BYTE&&(H=Te===st?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function S(b,_){let B;return b?_===null||_===Xn||_===Yi?B=i.DEPTH24_STENCIL8:_===un?B=i.DEPTH32F_STENCIL8:_===Xi&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Xn||_===Yi?B=i.DEPTH_COMPONENT24:_===un?B=i.DEPTH_COMPONENT32F:_===Xi&&(B=i.DEPTH_COMPONENT16),B}function R(b,_){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==qt&&b.minFilter!==nn?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function C(b){let _=b.target;_.removeEventListener("dispose",C),O(_),_.isVideoTexture&&h.delete(_)}function L(b){let _=b.target;_.removeEventListener("dispose",L),y(_)}function O(b){let _=n.get(b);if(_.__webglInit===void 0)return;let B=b.source,W=f.get(B);if(W){let Z=W[_.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&M(b),Object.keys(W).length===0&&f.delete(B)}n.remove(b)}function M(b){let _=n.get(b);i.deleteTexture(_.__webglTexture);let B=b.source,W=f.get(B);delete W[_.__cacheKey],a.memory.textures--}function y(b){let _=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let Z=0;Z<_.__webglFramebuffer[W].length;Z++)i.deleteFramebuffer(_.__webglFramebuffer[W][Z]);else i.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)i.deleteFramebuffer(_.__webglFramebuffer[W]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let B=b.textures;for(let W=0,Z=B.length;W<Z;W++){let H=n.get(B[W]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),a.memory.textures--),n.remove(B[W])}n.remove(b)}let P=0;function z(){P=0}function G(){let b=P;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),P+=1,b}function Y(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function $(b,_){let B=n.get(b);if(b.isVideoTexture&&Ve(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&B.__version!==b.version){let W=b.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,b,_);return}}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+_)}function X(b,_){let B=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){q(B,b,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+_)}function ne(b,_){let B=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){q(B,b,_);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+_)}function V(b,_){let B=n.get(b);if(b.version>0&&B.__version!==b.version){K(B,b,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+_)}let oe={[ei]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[cr]:i.MIRRORED_REPEAT},me={[qt]:i.NEAREST,[ec]:i.NEAREST_MIPMAP_NEAREST,[Ls]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Zr]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},Se={[sc]:i.NEVER,[hc]:i.ALWAYS,[rc]:i.LESS,[Uo]:i.LEQUAL,[ac]:i.EQUAL,[cc]:i.GEQUAL,[oc]:i.GREATER,[lc]:i.NOTEQUAL};function Ge(b,_){if(_.type===un&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===nn||_.magFilter===Zr||_.magFilter===Ls||_.magFilter===Wn||_.minFilter===nn||_.minFilter===Zr||_.minFilter===Ls||_.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,oe[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,oe[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,oe[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,me[_.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,me[_.minFilter]),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Se[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===qt||_.minFilter!==Ls&&_.minFilter!==Wn||_.type===un&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function We(b,_){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",C));let W=_.source,Z=f.get(W);Z===void 0&&(Z={},f.set(W,Z));let H=Y(_);if(H!==b.__cacheKey){Z[H]===void 0&&(Z[H]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Z[H].usedTimes++;let Te=Z[b.__cacheKey];Te!==void 0&&(Z[b.__cacheKey].usedTimes--,Te.usedTimes===0&&M(_)),b.__cacheKey=H,b.__webglTexture=Z[H].texture}return B}function Ue(b,_,B){return Math.floor(Math.floor(b/B)/_)}function Je(b,_,B,W){let H=b.updateRanges;if(H.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,B,W,_.data);else{H.sort((ee,de)=>ee.start-de.start);let Te=0;for(let ee=1;ee<H.length;ee++){let de=H[Te],Ae=H[ee],Me=de.start+de.count,he=Ue(Ae.start,_.width,4),Be=Ue(de.start,_.width,4);Ae.start<=Me+1&&he===Be&&Ue(Ae.start+Ae.count-1,_.width,4)===he?de.count=Math.max(de.count,Ae.start+Ae.count-de.start):(++Te,H[Te]=Ae)}H.length=Te+1;let se=i.getParameter(i.UNPACK_ROW_LENGTH),ve=i.getParameter(i.UNPACK_SKIP_PIXELS),be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ee=0,de=H.length;ee<de;ee++){let Ae=H[ee],Me=Math.floor(Ae.start/4),he=Math.ceil(Ae.count/4),Be=Me%_.width,I=Math.floor(Me/_.width),te=he,re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),t.texSubImage2D(i.TEXTURE_2D,0,Be,I,te,re,B,W,_.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function q(b,_,B){let W=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(W=i.TEXTURE_3D);let Z=We(b,_),H=_.source;t.bindTexture(W,b.__webglTexture,i.TEXTURE0+B);let Te=n.get(H);if(H.version!==Te.__version||Z===!0){t.activeTexture(i.TEXTURE0+B);let se=Ze.getPrimaries(Ze.workingColorSpace),ve=_.colorSpace===Cn?null:Ze.getPrimaries(_.colorSpace),be=_.colorSpace===Cn||se===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ee=v(_.image,!1,s.maxTextureSize);ee=ft(_,ee);let de=r.convert(_.format,_.colorSpace),Ae=r.convert(_.type),Me=E(_.internalFormat,de,Ae,_.colorSpace,_.isVideoTexture);Ge(W,_);let he,Be=_.mipmaps,I=_.isVideoTexture!==!0,te=Te.__version===void 0||Z===!0,re=H.dataReady,_e=R(_,ee);if(_.isDepthTexture)Me=S(_.format===Ji,_.type),te&&(I?t.texStorage2D(i.TEXTURE_2D,1,Me,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Me,ee.width,ee.height,0,de,Ae,null));else if(_.isDataTexture)if(Be.length>0){I&&te&&t.texStorage2D(i.TEXTURE_2D,_e,Me,Be[0].width,Be[0].height);for(let j=0,J=Be.length;j<J;j++)he=Be[j],I?re&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,he.width,he.height,de,Ae,he.data):t.texImage2D(i.TEXTURE_2D,j,Me,he.width,he.height,0,de,Ae,he.data);_.generateMipmaps=!1}else I?(te&&t.texStorage2D(i.TEXTURE_2D,_e,Me,ee.width,ee.height),re&&Je(_,ee,de,Ae)):t.texImage2D(i.TEXTURE_2D,0,Me,ee.width,ee.height,0,de,Ae,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){I&&te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Me,Be[0].width,Be[0].height,ee.depth);for(let j=0,J=Be.length;j<J;j++)if(he=Be[j],_.format!==$t)if(de!==null)if(I){if(re)if(_.layerUpdates.size>0){let ge=ko(he.width,he.height,_.format,_.type);for(let ze of _.layerUpdates){let nt=he.data.subarray(ze*ge/he.data.BYTES_PER_ELEMENT,(ze+1)*ge/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,ze,he.width,he.height,1,de,nt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,he.width,he.height,ee.depth,de,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Me,he.width,he.height,ee.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,he.width,he.height,ee.depth,de,Ae,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Me,he.width,he.height,ee.depth,0,de,Ae,he.data)}else{I&&te&&t.texStorage2D(i.TEXTURE_2D,_e,Me,Be[0].width,Be[0].height);for(let j=0,J=Be.length;j<J;j++)he=Be[j],_.format!==$t?de!==null?I?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,he.width,he.height,de,he.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Me,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?re&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,he.width,he.height,de,Ae,he.data):t.texImage2D(i.TEXTURE_2D,j,Me,he.width,he.height,0,de,Ae,he.data)}else if(_.isDataArrayTexture)if(I){if(te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Me,ee.width,ee.height,ee.depth),re)if(_.layerUpdates.size>0){let j=ko(ee.width,ee.height,_.format,_.type);for(let J of _.layerUpdates){let ge=ee.data.subarray(J*j/ee.data.BYTES_PER_ELEMENT,(J+1)*j/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ee.width,ee.height,1,de,Ae,ge)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,de,Ae,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,ee.width,ee.height,ee.depth,0,de,Ae,ee.data);else if(_.isData3DTexture)I?(te&&t.texStorage3D(i.TEXTURE_3D,_e,Me,ee.width,ee.height,ee.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,de,Ae,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Me,ee.width,ee.height,ee.depth,0,de,Ae,ee.data);else if(_.isFramebufferTexture){if(te)if(I)t.texStorage2D(i.TEXTURE_2D,_e,Me,ee.width,ee.height);else{let j=ee.width,J=ee.height;for(let ge=0;ge<_e;ge++)t.texImage2D(i.TEXTURE_2D,ge,Me,j,J,0,de,Ae,null),j>>=1,J>>=1}}else if(Be.length>0){if(I&&te){let j=at(Be[0]);t.texStorage2D(i.TEXTURE_2D,_e,Me,j.width,j.height)}for(let j=0,J=Be.length;j<J;j++)he=Be[j],I?re&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,de,Ae,he):t.texImage2D(i.TEXTURE_2D,j,Me,de,Ae,he);_.generateMipmaps=!1}else if(I){if(te){let j=at(ee);t.texStorage2D(i.TEXTURE_2D,_e,Me,j.width,j.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Ae,ee)}else t.texImage2D(i.TEXTURE_2D,0,Me,de,Ae,ee);m(_)&&d(W),Te.__version=H.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function K(b,_,B){if(_.image.length!==6)return;let W=We(b,_),Z=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+B);let H=n.get(Z);if(Z.version!==H.__version||W===!0){t.activeTexture(i.TEXTURE0+B);let Te=Ze.getPrimaries(Ze.workingColorSpace),se=_.colorSpace===Cn?null:Ze.getPrimaries(_.colorSpace),ve=_.colorSpace===Cn||Te===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let be=_.isCompressedTexture||_.image[0].isCompressedTexture,ee=_.image[0]&&_.image[0].isDataTexture,de=[];for(let J=0;J<6;J++)!be&&!ee?de[J]=v(_.image[J],!0,s.maxCubemapSize):de[J]=ee?_.image[J].image:_.image[J],de[J]=ft(_,de[J]);let Ae=de[0],Me=r.convert(_.format,_.colorSpace),he=r.convert(_.type),Be=E(_.internalFormat,Me,he,_.colorSpace),I=_.isVideoTexture!==!0,te=H.__version===void 0||W===!0,re=Z.dataReady,_e=R(_,Ae);Ge(i.TEXTURE_CUBE_MAP,_);let j;if(be){I&&te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Be,Ae.width,Ae.height);for(let J=0;J<6;J++){j=de[J].mipmaps;for(let ge=0;ge<j.length;ge++){let ze=j[ge];_.format!==$t?Me!==null?I?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,ze.width,ze.height,Me,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,Be,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,ze.width,ze.height,Me,he,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,Be,ze.width,ze.height,0,Me,he,ze.data)}}}else{if(j=_.mipmaps,I&&te){j.length>0&&_e++;let J=at(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Be,J.width,J.height)}for(let J=0;J<6;J++)if(ee){I?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,de[J].width,de[J].height,Me,he,de[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Be,de[J].width,de[J].height,0,Me,he,de[J].data);for(let ge=0;ge<j.length;ge++){let nt=j[ge].image[J].image;I?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,nt.width,nt.height,Me,he,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,Be,nt.width,nt.height,0,Me,he,nt.data)}}else{I?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Me,he,de[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Be,Me,he,de[J]);for(let ge=0;ge<j.length;ge++){let ze=j[ge];I?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Me,he,ze.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,Be,Me,he,ze.image[J])}}}m(_)&&d(i.TEXTURE_CUBE_MAP),H.__version=Z.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function xe(b,_,B,W,Z,H){let Te=r.convert(B.format,B.colorSpace),se=r.convert(B.type),ve=E(B.internalFormat,Te,se,B.colorSpace),be=n.get(_),ee=n.get(B);if(ee.__renderTarget=_,!be.__hasExternalTextures){let de=Math.max(1,_.width>>H),Ae=Math.max(1,_.height>>H);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,H,ve,de,Ae,_.depth,0,Te,se,null):t.texImage2D(Z,H,ve,de,Ae,0,Te,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),ye(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,Z,ee.__webglTexture,0,tt(_)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,Z,ee.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(b,_,B){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer){let W=_.depthTexture,Z=W&&W.isDepthTexture?W.type:null,H=S(_.stencilBuffer,Z),Te=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=tt(_);ye(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,H,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,H,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,H,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,b)}else{let W=_.textures;for(let Z=0;Z<W.length;Z++){let H=W[Z],Te=r.convert(H.format,H.colorSpace),se=r.convert(H.type),ve=E(H.internalFormat,Te,se,H.colorSpace),be=tt(_);B&&ye(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ve,_.width,_.height):ye(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ve,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ve,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(_.depthTexture);W.__renderTarget=_,(!W.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),$(_.depthTexture,0);let Z=W.__webglTexture,H=tt(_);if(_.depthTexture.format===Li)ye(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(_.depthTexture.format===Ji)ye(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ye(b){let _=n.get(b),B=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let W=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),W){let Z=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,W.removeEventListener("dispose",Z)};W.addEventListener("dispose",Z),_.__depthDisposeCallback=Z}_.__boundDepthTexture=W}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let W=b.texture.mipmaps;W&&W.length>0?Ee(_.__webglFramebuffer[0],b):Ee(_.__webglFramebuffer,b)}else if(B){_.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[W]),_.__webglDepthbuffer[W]===void 0)_.__webglDepthbuffer[W]=i.createRenderbuffer(),Le(_.__webglDepthbuffer[W],b,!1);else{let Z=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,H)}}else{let W=b.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Le(_.__webglDepthbuffer,b,!1);else{let Z=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,H)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(b,_,B){let W=n.get(b);_!==void 0&&xe(W.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ye(b)}function T(b){let _=b.texture,B=n.get(b),W=n.get(_);b.addEventListener("dispose",L);let Z=b.textures,H=b.isWebGLCubeRenderTarget===!0,Te=Z.length>1;if(Te||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=_.version,a.memory.textures++),H){B.__webglFramebuffer=[];for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer[se]=[];for(let ve=0;ve<_.mipmaps.length;ve++)B.__webglFramebuffer[se][ve]=i.createFramebuffer()}else B.__webglFramebuffer[se]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer=[];for(let se=0;se<_.mipmaps.length;se++)B.__webglFramebuffer[se]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Te)for(let se=0,ve=Z.length;se<ve;se++){let be=n.get(Z[se]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&ye(b)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let se=0;se<Z.length;se++){let ve=Z[se];B.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[se]);let be=r.convert(ve.format,ve.colorSpace),ee=r.convert(ve.type),de=E(ve.internalFormat,be,ee,ve.colorSpace,b.isXRRenderTarget===!0),Ae=tt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,de,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,B.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(B.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,_);for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0)for(let ve=0;ve<_.mipmaps.length;ve++)xe(B.__webglFramebuffer[se][ve],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve);else xe(B.__webglFramebuffer[se],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(_)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let se=0,ve=Z.length;se<ve;se++){let be=Z[se],ee=n.get(be),de=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(de=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ee.__webglTexture),Ge(de,be),xe(B.__webglFramebuffer,b,be,i.COLOR_ATTACHMENT0+se,de,0),m(be)&&d(de)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(se=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,W.__webglTexture),Ge(se,_),_.mipmaps&&_.mipmaps.length>0)for(let ve=0;ve<_.mipmaps.length;ve++)xe(B.__webglFramebuffer[ve],b,_,i.COLOR_ATTACHMENT0,se,ve);else xe(B.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,se,0);m(_)&&d(se),t.unbindTexture()}b.depthBuffer&&Ye(b)}function Fe(b){let _=b.textures;for(let B=0,W=_.length;B<W;B++){let Z=_[B];if(m(Z)){let H=w(b),Te=n.get(Z).__webglTexture;t.bindTexture(H,Te),d(H),t.unbindTexture()}}}let Oe=[],De=[];function ce(b){if(b.samples>0){if(ye(b)===!1){let _=b.textures,B=b.width,W=b.height,Z=i.COLOR_BUFFER_BIT,H=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(b),se=_.length>1;if(se)for(let be=0;be<_.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let ve=b.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let be=0;be<_.length;be++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let ee=n.get(_[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,B,W,0,0,B,W,Z,i.NEAREST),c===!0&&(Oe.length=0,De.length=0,Oe.push(i.COLOR_ATTACHMENT0+be),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Oe.push(H),De.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,De)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let be=0;be<_.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let ee=n.get(_[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let _=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function tt(b){return Math.min(s.maxSamples,b.samples)}function ye(b){let _=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ve(b){let _=a.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function ft(b,_){let B=b.colorSpace,W=b.format,Z=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||B!==ti&&B!==Cn&&(Ze.getTransfer(B)===st?(W!==$t||Z!==an)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),_}function at(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=z,this.setTexture2D=$,this.setTexture2DArray=X,this.setTexture3D=ne,this.setTextureCube=V,this.rebindTextures=et,this.setupRenderTarget=T,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ye}function vm(i,e){function t(n,s=Cn){let r,a=Ze.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===Qr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ao)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Co)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===To)return i.BYTE;if(n===wo)return i.SHORT;if(n===Xi)return i.UNSIGNED_SHORT;if(n===Kr)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===Ro)return i.ALPHA;if(n===Io)return i.RGB;if(n===$t)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===Po)return i.RED;if(n===ea)return i.RED_INTEGER;if(n===Lo)return i.RG;if(n===ta)return i.RG_INTEGER;if(n===na)return i.RGBA_INTEGER;if(n===Ds||n===Us||n===Ns||n===Fs)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ia||n===sa||n===ra||n===aa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oa||n===la||n===ca)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oa||n===la)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ca)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Ma||n===Sa||n===ba)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ha)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ua)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===da)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ma)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ga)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_a)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===va)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ya)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ma)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ba)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ea||n===Ta||n===wa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ea)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Aa||n===Ca||n===Ra||n===Ia)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ym=`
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

}`,tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:ym,fragmentShader:Mm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nl=class extends Sn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,x=null,v=typeof XRWebGLBinding<"u",m=new tl,d={},w=t.getContextAttributes(),E=null,S=null,R=[],C=[],L=new Ce,O=null,M=new wt;M.viewport=new dt;let y=new wt;y.viewport=new dt;let P=[M,y],z=new Fr,G=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=R[q];return K===void 0&&(K=new Bi,R[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=R[q];return K===void 0&&(K=new Bi,R[q]=K),K.getGripSpace()},this.getHand=function(q){let K=R[q];return K===void 0&&(K=new Bi,R[q]=K),K.getHandSpace()};function $(q){let K=C.indexOf(q.inputSource);if(K===-1)return;let xe=R[K];xe!==void 0&&(xe.update(q.inputSource,q.frame,l||a),xe.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ne);for(let q=0;q<R.length;q++){let K=C[q];K!==null&&(C[q]=null,R[q].disconnect(K))}G=null,Y=null,m.reset();for(let q in d)delete d[q];e.setRenderTarget(E),p=null,f=null,u=null,s=null,S=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ne),w.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(L),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Le=null,Ee=null;w.depth&&(Ee=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=w.stencil?Ji:Li,Le=w.stencil?Yi:Xn);let Ye={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ye),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new cn(f.textureWidth,f.textureHeight,{format:$t,type:an,depthTexture:new Ss(f.textureWidth,f.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new cn(p.framebufferWidth,p.framebufferHeight,{format:$t,type:an,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(q){for(let K=0;K<q.removed.length;K++){let xe=q.removed[K],Le=C.indexOf(xe);Le>=0&&(C[Le]=null,R[Le].disconnect(xe))}for(let K=0;K<q.added.length;K++){let xe=q.added[K],Le=C.indexOf(xe);if(Le===-1){for(let Ye=0;Ye<R.length;Ye++)if(Ye>=C.length){C.push(xe),Le=Ye;break}else if(C[Ye]===null){C[Ye]=xe,Le=Ye;break}if(Le===-1)break}let Ee=R[Le];Ee&&Ee.connect(xe)}}let V=new U,oe=new U;function me(q,K,xe){V.setFromMatrixPosition(K.matrixWorld),oe.setFromMatrixPosition(xe.matrixWorld);let Le=V.distanceTo(oe),Ee=K.projectionMatrix.elements,Ye=xe.projectionMatrix.elements,et=Ee[14]/(Ee[10]-1),T=Ee[14]/(Ee[10]+1),Fe=(Ee[9]+1)/Ee[5],Oe=(Ee[9]-1)/Ee[5],De=(Ee[8]-1)/Ee[0],ce=(Ye[8]+1)/Ye[0],tt=et*De,ye=et*ce,Ve=Le/(-De+ce),ft=Ve*-De;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ft),q.translateZ(Ve),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ee[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let at=et+Ve,b=T+Ve,_=tt-ft,B=ye+(Le-ft),W=Fe*T/b*at,Z=Oe*T/b*at;q.projectionMatrix.makePerspective(_,B,W,Z,at,b),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Se(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let K=q.near,xe=q.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),z.near=y.near=M.near=K,z.far=y.far=M.far=xe,(G!==z.near||Y!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),G=z.near,Y=z.far),z.layers.mask=q.layers.mask|6,M.layers.mask=z.layers.mask&3,y.layers.mask=z.layers.mask&5;let Le=q.parent,Ee=z.cameras;Se(z,Le);for(let Ye=0;Ye<Ee.length;Ye++)Se(Ee[Ye],Le);Ee.length===2?me(z,M,y):z.projectionMatrix.copy(M.projectionMatrix),Ge(q,z,Le)};function Ge(q,K,xe){xe===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(xe.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Di*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(q){return d[q]};let We=null;function Ue(q,K){if(h=K.getViewerPose(l||a),x=K,h!==null){let xe=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Le=!1;xe.length!==z.cameras.length&&(z.cameras.length=0,Le=!0);for(let T=0;T<xe.length;T++){let Fe=xe[T],Oe=null;if(p!==null)Oe=p.getViewport(Fe);else{let ce=u.getViewSubImage(f,Fe);Oe=ce.viewport,T===0&&(e.setRenderTargetTextures(S,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(S))}let De=P[T];De===void 0&&(De=new wt,De.layers.enable(T),De.viewport=new dt,P[T]=De),De.matrix.fromArray(Fe.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Fe.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),T===0&&(z.matrix.copy(De.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Le===!0&&z.cameras.push(De)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let T=u.getDepthInformation(xe[0]);T&&T.isValid&&T.texture&&m.init(T,s.renderState)}if(Ee&&Ee.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let T=0;T<xe.length;T++){let Fe=xe[T].camera;if(Fe){let Oe=d[Fe];Oe||(Oe=new bs,d[Fe]=Oe);let De=u.getCameraImage(Fe);Oe.sourceTexture=De}}}}for(let xe=0;xe<R.length;xe++){let Le=C[xe],Ee=R[xe];Le!==null&&Ee!==void 0&&Ee.update(Le,K,l||a)}We&&We(q,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),x=null}let Je=new zc;Je.setAnimationLoop(Ue),this.setAnimationLoop=function(q){We=q},this.dispose=function(){}}},ci=new sn,Sm=new ut;function bm(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Bo(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,E,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,w,E):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Mt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Mt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=e.get(d),E=w.envMap,S=w.envMapRotation;E&&(m.envMap.value=E,ci.copy(S),ci.x*=-1,ci.y*=-1,ci.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),m.envMapRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(ci)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,w,E){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=E*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Mt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let w=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Em(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,E){let S=E.program;n.uniformBlockBinding(w,S)}function l(w,E){let S=s[w.id];S===void 0&&(x(w),S=h(w),s[w.id]=S,w.addEventListener("dispose",m));let R=E.program;n.updateUBOMapping(w,R);let C=e.render.frame;r[w.id]!==C&&(f(w),r[w.id]=C)}function h(w){let E=u();w.__bindingPointIndex=E;let S=i.createBuffer(),R=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let E=s[w.id],S=w.uniforms,R=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let C=0,L=S.length;C<L;C++){let O=Array.isArray(S[C])?S[C]:[S[C]];for(let M=0,y=O.length;M<y;M++){let P=O[M];if(p(P,C,M,R)===!0){let z=P.__offset,G=Array.isArray(P.value)?P.value:[P.value],Y=0;for(let $=0;$<G.length;$++){let X=G[$],ne=v(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,z+Y,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,Y),Y+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,E,S,R){let C=w.value,L=E+"_"+S;if(R[L]===void 0)return typeof C=="number"||typeof C=="boolean"?R[L]=C:R[L]=C.clone(),!0;{let O=R[L];if(typeof C=="number"||typeof C=="boolean"){if(O!==C)return R[L]=C,!0}else if(O.equals(C)===!1)return O.copy(C),!0}return!1}function x(w){let E=w.uniforms,S=0,R=16;for(let L=0,O=E.length;L<O;L++){let M=Array.isArray(E[L])?E[L]:[E[L]];for(let y=0,P=M.length;y<P;y++){let z=M[y],G=Array.isArray(z.value)?z.value:[z.value];for(let Y=0,$=G.length;Y<$;Y++){let X=G[Y],ne=v(X),V=S%R,oe=V%ne.boundary,me=V+oe;S+=oe,me!==0&&R-me<ne.storage&&(S+=R-me),z.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=S,S+=ne.storage}}}let C=S%R;return C>0&&(S+=R-C),w.__size=S,w.__cache={},this}function v(w){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function m(w){let E=w.target;E.removeEventListener("dispose",m);let S=a.indexOf(E.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Ua=class{constructor(e={}){let{canvas:t=uc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,w=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,R=!1;this._outputColorSpace=Tt;let C=0,L=0,O=null,M=-1,y=null,P=new dt,z=new dt,G=null,Y=new Xe(0),$=0,X=t.width,ne=t.height,V=1,oe=null,me=null,Se=new dt(0,0,X,ne),Ge=new dt(0,0,X,ne),We=!1,Ue=new ki,Je=!1,q=!1,K=new ut,xe=new U,Le=new dt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function et(){return O===null?V:1}let T=n;function Fe(g,A){return t.getContext(g,A)}try{let g={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",j,!1),T===null){let A="webgl2";if(T=Fe(A,g),T===null)throw Fe(A)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(g){throw console.error("THREE.WebGLRenderer: "+g.message),g}let Oe,De,ce,tt,ye,Ve,ft,at,b,_,B,W,Z,H,Te,se,ve,be,ee,de,Ae,Me,he,Be;function I(){Oe=new kf(T),Oe.init(),Me=new vm(T,Oe),De=new Nf(T,Oe,e,Me),ce=new _m(T,Oe),De.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),tt=new Xf(T),ye=new sm,Ve=new xm(T,Oe,ce,ye,De,Me,tt),ft=new Of(S),at=new Hf(S),b=new Zh(T),he=new Df(T,b),_=new Gf(T,b,tt,he),B=new Yf(T,_,b,tt),ee=new qf(T,De,Ve),se=new Ff(ye),W=new im(S,ft,at,Oe,De,he,se),Z=new bm(S,ye),H=new am,Te=new dm(Oe),be=new Lf(S,ft,at,ce,B,p,c),ve=new mm(S,B,De),Be=new Em(T,tt,De,ce),de=new Uf(T,Oe,tt),Ae=new Wf(T,Oe,tt),tt.programs=W.programs,S.capabilities=De,S.extensions=Oe,S.properties=ye,S.renderLists=H,S.shadowMap=ve,S.state=ce,S.info=tt}I();let te=new nl(S,T);this.xr=te,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let g=Oe.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){let g=Oe.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(g){g!==void 0&&(V=g,this.setSize(X,ne,!1))},this.getSize=function(g){return g.set(X,ne)},this.setSize=function(g,A,N=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=g,ne=A,t.width=Math.floor(g*V),t.height=Math.floor(A*V),N===!0&&(t.style.width=g+"px",t.style.height=A+"px"),this.setViewport(0,0,g,A)},this.getDrawingBufferSize=function(g){return g.set(X*V,ne*V).floor()},this.setDrawingBufferSize=function(g,A,N){X=g,ne=A,V=N,t.width=Math.floor(g*N),t.height=Math.floor(A*N),this.setViewport(0,0,g,A)},this.getCurrentViewport=function(g){return g.copy(P)},this.getViewport=function(g){return g.copy(Se)},this.setViewport=function(g,A,N,F){g.isVector4?Se.set(g.x,g.y,g.z,g.w):Se.set(g,A,N,F),ce.viewport(P.copy(Se).multiplyScalar(V).round())},this.getScissor=function(g){return g.copy(Ge)},this.setScissor=function(g,A,N,F){g.isVector4?Ge.set(g.x,g.y,g.z,g.w):Ge.set(g,A,N,F),ce.scissor(z.copy(Ge).multiplyScalar(V).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(g){ce.setScissorTest(We=g)},this.setOpaqueSort=function(g){oe=g},this.setTransparentSort=function(g){me=g},this.getClearColor=function(g){return g.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(g=!0,A=!0,N=!0){let F=0;if(g){let D=!1;if(O!==null){let Q=O.texture.format;D=Q===na||Q===ta||Q===ea}if(D){let Q=O.texture.type,ae=Q===an||Q===Xn||Q===Xi||Q===Yi||Q===Qr||Q===jr,pe=be.getClearColor(),fe=be.getClearAlpha(),we=pe.r,Ie=pe.g,ie=pe.b;ae?(x[0]=we,x[1]=Ie,x[2]=ie,x[3]=fe,T.clearBufferuiv(T.COLOR,0,x)):(v[0]=we,v[1]=Ie,v[2]=ie,v[3]=fe,T.clearBufferiv(T.COLOR,0,v))}else F|=T.COLOR_BUFFER_BIT}A&&(F|=T.DEPTH_BUFFER_BIT),N&&(F|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",j,!1),be.dispose(),H.dispose(),Te.dispose(),ye.dispose(),ft.dispose(),at.dispose(),B.dispose(),he.dispose(),Be.dispose(),W.dispose(),te.dispose(),te.removeEventListener("sessionstart",gt),te.removeEventListener("sessionend",fi),on.stop()};function re(g){g.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let g=tt.autoReset,A=ve.enabled,N=ve.autoUpdate,F=ve.needsUpdate,D=ve.type;I(),tt.autoReset=g,ve.enabled=A,ve.autoUpdate=N,ve.needsUpdate=F,ve.type=D}function j(g){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function J(g){let A=g.target;A.removeEventListener("dispose",J),ge(A)}function ge(g){ze(g),ye.remove(g)}function ze(g){let A=ye.get(g).programs;A!==void 0&&(A.forEach(function(N){W.releaseProgram(N)}),g.isShaderMaterial&&W.releaseShaderCache(g))}this.renderBufferDirect=function(g,A,N,F,D,Q){A===null&&(A=Ee);let ae=D.isMesh&&D.matrixWorld.determinant()<0,pe=gi(g,A,N,F,D);ce.setMaterial(F,ae);let fe=N.index,we=1;if(F.wireframe===!0){if(fe=_.getWireframeAttribute(N),fe===void 0)return;we=2}let Ie=N.drawRange,ie=N.attributes.position,Ne=Ie.start*we,Ke=(Ie.start+Ie.count)*we;Q!==null&&(Ne=Math.max(Ne,Q.start*we),Ke=Math.min(Ke,(Q.start+Q.count)*we)),fe!==null?(Ne=Math.max(Ne,0),Ke=Math.min(Ke,fe.count)):ie!=null&&(Ne=Math.max(Ne,0),Ke=Math.min(Ke,ie.count));let lt=Ke-Ne;if(lt<0||lt===1/0)return;he.setup(D,F,pe,N,fe);let rt,Qe=de;if(fe!==null&&(rt=b.get(fe),Qe=Ae,Qe.setIndex(rt)),D.isMesh)F.wireframe===!0?(ce.setLineWidth(F.wireframeLinewidth*et()),Qe.setMode(T.LINES)):Qe.setMode(T.TRIANGLES);else if(D.isLine){let Pe=F.linewidth;Pe===void 0&&(Pe=1),ce.setLineWidth(Pe*et()),D.isLineSegments?Qe.setMode(T.LINES):D.isLineLoop?Qe.setMode(T.LINE_LOOP):Qe.setMode(T.LINE_STRIP)}else D.isPoints?Qe.setMode(T.POINTS):D.isSprite&&Qe.setMode(T.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Ui("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))Qe.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Pe=D._multiDrawStarts,ct=D._multiDrawCounts,je=D._multiDrawCount,Nt=fe?b.get(fe).bytesPerElement:1,_i=ye.get(F).currentProgram.getUniforms();for(let Ft=0;Ft<je;Ft++)_i.setValue(T,"_gl_DrawID",Ft),Qe.render(Pe[Ft]/Nt,ct[Ft])}else if(D.isInstancedMesh)Qe.renderInstances(Ne,lt,D.count);else if(N.isInstancedBufferGeometry){let Pe=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,ct=Math.min(N.instanceCount,Pe);Qe.renderInstances(Ne,lt,ct)}else Qe.render(Ne,lt)};function nt(g,A,N){g.transparent===!0&&g.side===Jt&&g.forceSinglePass===!1?(g.side=Mt,g.needsUpdate=!0,mi(g,A,N),g.side=Xt,g.needsUpdate=!0,mi(g,A,N),g.side=Jt):mi(g,A,N)}this.compile=function(g,A,N=null){N===null&&(N=g),d=Te.get(N),d.init(A),E.push(d),N.traverseVisible(function(D){D.isLight&&D.layers.test(A.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),g!==N&&g.traverseVisible(function(D){D.isLight&&D.layers.test(A.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),d.setupLights();let F=new Set;return g.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let Q=D.material;if(Q)if(Array.isArray(Q))for(let ae=0;ae<Q.length;ae++){let pe=Q[ae];nt(pe,N,D),F.add(pe)}else nt(Q,N,D),F.add(Q)}),d=E.pop(),F},this.compileAsync=function(g,A,N=null){let F=this.compile(g,A,N);return new Promise(D=>{function Q(){if(F.forEach(function(ae){ye.get(ae).currentProgram.isReady()&&F.delete(ae)}),F.size===0){D(g);return}setTimeout(Q,10)}Oe.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let $e=null;function St(g){$e&&$e(g)}function gt(){on.stop()}function fi(){on.start()}let on=new zc;on.setAnimationLoop(St),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(g){$e=g,te.setAnimationLoop(g),g===null?on.stop():on.start()},te.addEventListener("sessionstart",gt),te.addEventListener("sessionend",fi),this.render=function(g,A){if(A!==void 0&&A.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(A),A=te.getCamera()),g.isScene===!0&&g.onBeforeRender(S,g,A,O),d=Te.get(g,E.length),d.init(A),E.push(d),K.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),Ue.setFromProjectionMatrix(K,tn,A.reversedDepth),q=this.localClippingEnabled,Je=se.init(this.clippingPlanes,q),m=H.get(g,w.length),m.init(),w.push(m),te.enabled===!0&&te.isPresenting===!0){let Q=S.xr.getDepthSensingMesh();Q!==null&&Zt(Q,A,-1/0,S.sortObjects)}Zt(g,A,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(oe,me),Ye=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ye&&be.addToRenderList(m,g),this.info.render.frame++,Je===!0&&se.beginShadows();let N=d.state.shadowsArray;ve.render(N,g,A),Je===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let F=m.opaque,D=m.transmissive;if(d.setupLights(),A.isArrayCamera){let Q=A.cameras;if(D.length>0)for(let ae=0,pe=Q.length;ae<pe;ae++){let fe=Q[ae];es(F,D,g,fe)}Ye&&be.render(g);for(let ae=0,pe=Q.length;ae<pe;ae++){let fe=Q[ae];pi(m,g,fe,fe.viewport)}}else D.length>0&&es(F,D,g,A),Ye&&be.render(g),pi(m,g,A);O!==null&&L===0&&(Ve.updateMultisampleRenderTarget(O),Ve.updateRenderTargetMipmap(O)),g.isScene===!0&&g.onAfterRender(S,g,A),he.resetDefaultState(),M=-1,y=null,E.pop(),E.length>0?(d=E[E.length-1],Je===!0&&se.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Zt(g,A,N,F){if(g.visible===!1)return;if(g.layers.test(A.layers)){if(g.isGroup)N=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(A);else if(g.isLight)d.pushLight(g),g.castShadow&&d.pushShadow(g);else if(g.isSprite){if(!g.frustumCulled||Ue.intersectsSprite(g)){F&&Le.setFromMatrixPosition(g.matrixWorld).applyMatrix4(K);let ae=B.update(g),pe=g.material;pe.visible&&m.push(g,ae,pe,N,Le.z,null)}}else if((g.isMesh||g.isLine||g.isPoints)&&(!g.frustumCulled||Ue.intersectsObject(g))){let ae=B.update(g),pe=g.material;if(F&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),Le.copy(g.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Le.copy(ae.boundingSphere.center)),Le.applyMatrix4(g.matrixWorld).applyMatrix4(K)),Array.isArray(pe)){let fe=ae.groups;for(let we=0,Ie=fe.length;we<Ie;we++){let ie=fe[we],Ne=pe[ie.materialIndex];Ne&&Ne.visible&&m.push(g,ae,Ne,N,Le.z,ie)}}else pe.visible&&m.push(g,ae,pe,N,Le.z,null)}}let Q=g.children;for(let ae=0,pe=Q.length;ae<pe;ae++)Zt(Q[ae],A,N,F)}function pi(g,A,N,F){let D=g.opaque,Q=g.transmissive,ae=g.transparent;d.setupLightsView(N),Je===!0&&se.setGlobalState(S.clippingPlanes,N),F&&ce.viewport(P.copy(F)),D.length>0&&fn(D,A,N),Q.length>0&&fn(Q,A,N),ae.length>0&&fn(ae,A,N),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function es(g,A,N,F){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[F.id]===void 0&&(d.state.transmissionRenderTarget[F.id]=new cn(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?qi:an,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));let Q=d.state.transmissionRenderTarget[F.id],ae=F.viewport||P;Q.setSize(ae.z*S.transmissionResolutionScale,ae.w*S.transmissionResolutionScale);let pe=S.getRenderTarget(),fe=S.getActiveCubeFace(),we=S.getActiveMipmapLevel();S.setRenderTarget(Q),S.getClearColor(Y),$=S.getClearAlpha(),$<1&&S.setClearColor(16777215,.5),S.clear(),Ye&&be.render(N);let Ie=S.toneMapping;S.toneMapping=An;let ie=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),d.setupLightsView(F),Je===!0&&se.setGlobalState(S.clippingPlanes,F),fn(g,N,F),Ve.updateMultisampleRenderTarget(Q),Ve.updateRenderTargetMipmap(Q),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Ke=0,lt=A.length;Ke<lt;Ke++){let rt=A[Ke],Qe=rt.object,Pe=rt.geometry,ct=rt.material,je=rt.group;if(ct.side===Jt&&Qe.layers.test(F.layers)){let Nt=ct.side;ct.side=Mt,ct.needsUpdate=!0,ts(Qe,N,F,Pe,ct,je),ct.side=Nt,ct.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ve.updateMultisampleRenderTarget(Q),Ve.updateRenderTargetMipmap(Q))}S.setRenderTarget(pe,fe,we),S.setClearColor(Y,$),ie!==void 0&&(F.viewport=ie),S.toneMapping=Ie}function fn(g,A,N){let F=A.isScene===!0?A.overrideMaterial:null;for(let D=0,Q=g.length;D<Q;D++){let ae=g[D],pe=ae.object,fe=ae.geometry,we=ae.group,Ie=ae.material;Ie.allowOverride===!0&&F!==null&&(Ie=F),pe.layers.test(N.layers)&&ts(pe,A,N,fe,Ie,we)}}function ts(g,A,N,F,D,Q){g.onBeforeRender(S,A,N,F,D,Q),g.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),D.onBeforeRender(S,A,N,F,g,Q),D.transparent===!0&&D.side===Jt&&D.forceSinglePass===!1?(D.side=Mt,D.needsUpdate=!0,S.renderBufferDirect(N,A,F,D,g,Q),D.side=Xt,D.needsUpdate=!0,S.renderBufferDirect(N,A,F,D,g,Q),D.side=Jt):S.renderBufferDirect(N,A,F,D,g,Q),g.onAfterRender(S,A,N,F,D,Q)}function mi(g,A,N){A.isScene!==!0&&(A=Ee);let F=ye.get(g),D=d.state.lights,Q=d.state.shadowsArray,ae=D.state.version,pe=W.getParameters(g,D.state,Q,A,N),fe=W.getProgramCacheKey(pe),we=F.programs;F.environment=g.isMeshStandardMaterial?A.environment:null,F.fog=A.fog,F.envMap=(g.isMeshStandardMaterial?at:ft).get(g.envMap||F.environment),F.envMapRotation=F.environment!==null&&g.envMap===null?A.environmentRotation:g.envMapRotation,we===void 0&&(g.addEventListener("dispose",J),we=new Map,F.programs=we);let Ie=we.get(fe);if(Ie!==void 0){if(F.currentProgram===Ie&&F.lightsStateVersion===ae)return ns(g,pe),Ie}else pe.uniforms=W.getUniforms(g),g.onBeforeCompile(pe,S),Ie=W.acquireProgram(pe,fe),we.set(fe,Ie),F.uniforms=pe.uniforms;let ie=F.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(ie.clippingPlanes=se.uniform),ns(g,pe),F.needsLights=Hs(g),F.lightsStateVersion=ae,F.needsLights&&(ie.ambientLightColor.value=D.state.ambient,ie.lightProbe.value=D.state.probe,ie.directionalLights.value=D.state.directional,ie.directionalLightShadows.value=D.state.directionalShadow,ie.spotLights.value=D.state.spot,ie.spotLightShadows.value=D.state.spotShadow,ie.rectAreaLights.value=D.state.rectArea,ie.ltc_1.value=D.state.rectAreaLTC1,ie.ltc_2.value=D.state.rectAreaLTC2,ie.pointLights.value=D.state.point,ie.pointLightShadows.value=D.state.pointShadow,ie.hemisphereLights.value=D.state.hemi,ie.directionalShadowMap.value=D.state.directionalShadowMap,ie.directionalShadowMatrix.value=D.state.directionalShadowMatrix,ie.spotShadowMap.value=D.state.spotShadowMap,ie.spotLightMatrix.value=D.state.spotLightMatrix,ie.spotLightMap.value=D.state.spotLightMap,ie.pointShadowMap.value=D.state.pointShadowMap,ie.pointShadowMatrix.value=D.state.pointShadowMatrix),F.currentProgram=Ie,F.uniformsList=null,Ie}function Vs(g){if(g.uniformsList===null){let A=g.currentProgram.getUniforms();g.uniformsList=Ki.seqWithValue(A.seq,g.uniforms)}return g.uniformsList}function ns(g,A){let N=ye.get(g);N.outputColorSpace=A.outputColorSpace,N.batching=A.batching,N.batchingColor=A.batchingColor,N.instancing=A.instancing,N.instancingColor=A.instancingColor,N.instancingMorph=A.instancingMorph,N.skinning=A.skinning,N.morphTargets=A.morphTargets,N.morphNormals=A.morphNormals,N.morphColors=A.morphColors,N.morphTargetsCount=A.morphTargetsCount,N.numClippingPlanes=A.numClippingPlanes,N.numIntersection=A.numClipIntersection,N.vertexAlphas=A.vertexAlphas,N.vertexTangents=A.vertexTangents,N.toneMapping=A.toneMapping}function gi(g,A,N,F,D){A.isScene!==!0&&(A=Ee),Ve.resetTextureUnits();let Q=A.fog,ae=F.isMeshStandardMaterial?A.environment:null,pe=O===null?S.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ti,fe=(F.isMeshStandardMaterial?at:ft).get(F.envMap||ae),we=F.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Ie=!!N.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),ie=!!N.morphAttributes.position,Ne=!!N.morphAttributes.normal,Ke=!!N.morphAttributes.color,lt=An;F.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(lt=S.toneMapping);let rt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Qe=rt!==void 0?rt.length:0,Pe=ye.get(F),ct=d.state.lights;if(Je===!0&&(q===!0||g!==y)){let Rt=g===y&&F.id===M;se.setState(F,g,Rt)}let je=!1;F.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==ct.state.version||Pe.outputColorSpace!==pe||D.isBatchedMesh&&Pe.batching===!1||!D.isBatchedMesh&&Pe.batching===!0||D.isBatchedMesh&&Pe.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Pe.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Pe.instancing===!1||!D.isInstancedMesh&&Pe.instancing===!0||D.isSkinnedMesh&&Pe.skinning===!1||!D.isSkinnedMesh&&Pe.skinning===!0||D.isInstancedMesh&&Pe.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Pe.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Pe.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Pe.instancingMorph===!1&&D.morphTexture!==null||Pe.envMap!==fe||F.fog===!0&&Pe.fog!==Q||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==se.numPlanes||Pe.numIntersection!==se.numIntersection)||Pe.vertexAlphas!==we||Pe.vertexTangents!==Ie||Pe.morphTargets!==ie||Pe.morphNormals!==Ne||Pe.morphColors!==Ke||Pe.toneMapping!==lt||Pe.morphTargetsCount!==Qe)&&(je=!0):(je=!0,Pe.__version=F.version);let Nt=Pe.currentProgram;je===!0&&(Nt=mi(F,A,D));let _i=!1,Ft=!1,is=!1,ht=Nt.getUniforms(),kt=Pe.uniforms;if(ce.useProgram(Nt.program)&&(_i=!0,Ft=!0,is=!0),F.id!==M&&(M=F.id,Ft=!0),_i||y!==g){ce.buffers.depth.getReversed()&&g.reversedDepth!==!0&&(g._reversedDepth=!0,g.updateProjectionMatrix()),ht.setValue(T,"projectionMatrix",g.projectionMatrix),ht.setValue(T,"viewMatrix",g.matrixWorldInverse);let Lt=ht.map.cameraPosition;Lt!==void 0&&Lt.setValue(T,xe.setFromMatrixPosition(g.matrixWorld)),De.logarithmicDepthBuffer&&ht.setValue(T,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&ht.setValue(T,"isOrthographic",g.isOrthographicCamera===!0),y!==g&&(y=g,Ft=!0,is=!0)}if(D.isSkinnedMesh){ht.setOptional(T,D,"bindMatrix"),ht.setOptional(T,D,"bindMatrixInverse");let Rt=D.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),ht.setValue(T,"boneTexture",Rt.boneTexture,Ve))}D.isBatchedMesh&&(ht.setOptional(T,D,"batchingTexture"),ht.setValue(T,"batchingTexture",D._matricesTexture,Ve),ht.setOptional(T,D,"batchingIdTexture"),ht.setValue(T,"batchingIdTexture",D._indirectTexture,Ve),ht.setOptional(T,D,"batchingColorTexture"),D._colorsTexture!==null&&ht.setValue(T,"batchingColorTexture",D._colorsTexture,Ve));let Gt=N.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&ee.update(D,N,Nt),(Ft||Pe.receiveShadow!==D.receiveShadow)&&(Pe.receiveShadow=D.receiveShadow,ht.setValue(T,"receiveShadow",D.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(kt.envMap.value=fe,kt.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&A.environment!==null&&(kt.envMapIntensity.value=A.environmentIntensity),Ft&&(ht.setValue(T,"toneMappingExposure",S.toneMappingExposure),Pe.needsLights&&Oa(kt,is),Q&&F.fog===!0&&Z.refreshFogUniforms(kt,Q),Z.refreshMaterialUniforms(kt,F,V,ne,d.state.transmissionRenderTarget[g.id]),Ki.upload(T,Vs(Pe),kt,Ve)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Ki.upload(T,Vs(Pe),kt,Ve),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&ht.setValue(T,"center",D.center),ht.setValue(T,"modelViewMatrix",D.modelViewMatrix),ht.setValue(T,"normalMatrix",D.normalMatrix),ht.setValue(T,"modelMatrix",D.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let Rt=F.uniformsGroups;for(let Lt=0,Ba=Rt.length;Lt<Ba;Lt++){let qn=Rt[Lt];Be.update(qn,Nt),Be.bind(qn,Nt)}}return Nt}function Oa(g,A){g.ambientLightColor.needsUpdate=A,g.lightProbe.needsUpdate=A,g.directionalLights.needsUpdate=A,g.directionalLightShadows.needsUpdate=A,g.pointLights.needsUpdate=A,g.pointLightShadows.needsUpdate=A,g.spotLights.needsUpdate=A,g.spotLightShadows.needsUpdate=A,g.rectAreaLights.needsUpdate=A,g.hemisphereLights.needsUpdate=A}function Hs(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(g,A,N){let F=ye.get(g);F.__autoAllocateDepthBuffer=g.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),ye.get(g.texture).__webglTexture=A,ye.get(g.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:N,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(g,A){let N=ye.get(g);N.__webglFramebuffer=A,N.__useDefaultFramebuffer=A===void 0};let k=T.createFramebuffer();this.setRenderTarget=function(g,A=0,N=0){O=g,C=A,L=N;let F=!0,D=null,Q=!1,ae=!1;if(g){let fe=ye.get(g);if(fe.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(T.FRAMEBUFFER,null),F=!1;else if(fe.__webglFramebuffer===void 0)Ve.setupRenderTarget(g);else if(fe.__hasExternalTextures)Ve.rebindTextures(g,ye.get(g.texture).__webglTexture,ye.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){let ie=g.depthTexture;if(fe.__boundDepthTexture!==ie){if(ie!==null&&ye.has(ie)&&(g.width!==ie.image.width||g.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(g)}}let we=g.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ae=!0);let Ie=ye.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(Ie[A])?D=Ie[A][N]:D=Ie[A],Q=!0):g.samples>0&&Ve.useMultisampledRTT(g)===!1?D=ye.get(g).__webglMultisampledFramebuffer:Array.isArray(Ie)?D=Ie[N]:D=Ie,P.copy(g.viewport),z.copy(g.scissor),G=g.scissorTest}else P.copy(Se).multiplyScalar(V).floor(),z.copy(Ge).multiplyScalar(V).floor(),G=We;if(N!==0&&(D=k),ce.bindFramebuffer(T.FRAMEBUFFER,D)&&F&&ce.drawBuffers(g,D),ce.viewport(P),ce.scissor(z),ce.setScissorTest(G),Q){let fe=ye.get(g.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+A,fe.__webglTexture,N)}else if(ae){let fe=A;for(let we=0;we<g.textures.length;we++){let Ie=ye.get(g.textures[we]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+we,Ie.__webglTexture,N,fe)}}else if(g!==null&&N!==0){let fe=ye.get(g.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,fe.__webglTexture,N)}M=-1},this.readRenderTargetPixels=function(g,A,N,F,D,Q,ae,pe=0){if(!(g&&g.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=ye.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&ae!==void 0&&(fe=fe[ae]),fe){ce.bindFramebuffer(T.FRAMEBUFFER,fe);try{let we=g.textures[pe],Ie=we.format,ie=we.type;if(!De.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=g.width-F&&N>=0&&N<=g.height-D&&(g.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+pe),T.readPixels(A,N,F,D,Me.convert(Ie),Me.convert(ie),Q))}finally{let we=O!==null?ye.get(O).__webglFramebuffer:null;ce.bindFramebuffer(T.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(g,A,N,F,D,Q,ae,pe=0){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=ye.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&ae!==void 0&&(fe=fe[ae]),fe)if(A>=0&&A<=g.width-F&&N>=0&&N<=g.height-D){ce.bindFramebuffer(T.FRAMEBUFFER,fe);let we=g.textures[pe],Ie=we.format,ie=we.type;if(!De.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ne),T.bufferData(T.PIXEL_PACK_BUFFER,Q.byteLength,T.STREAM_READ),g.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+pe),T.readPixels(A,N,F,D,Me.convert(Ie),Me.convert(ie),0);let Ke=O!==null?ye.get(O).__webglFramebuffer:null;ce.bindFramebuffer(T.FRAMEBUFFER,Ke);let lt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await dc(T,lt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ne),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Q),T.deleteBuffer(Ne),T.deleteSync(lt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(g,A=null,N=0){let F=Math.pow(2,-N),D=Math.floor(g.image.width*F),Q=Math.floor(g.image.height*F),ae=A!==null?A.x:0,pe=A!==null?A.y:0;Ve.setTexture2D(g,0),T.copyTexSubImage2D(T.TEXTURE_2D,N,0,0,ae,pe,D,Q),ce.unbindTexture()};let le=T.createFramebuffer(),Re=T.createFramebuffer();this.copyTextureToTexture=function(g,A,N=null,F=null,D=0,Q=null){Q===null&&(D!==0?(Ui("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=D,D=0):Q=0);let ae,pe,fe,we,Ie,ie,Ne,Ke,lt,rt=g.isCompressedTexture?g.mipmaps[Q]:g.image;if(N!==null)ae=N.max.x-N.min.x,pe=N.max.y-N.min.y,fe=N.isBox3?N.max.z-N.min.z:1,we=N.min.x,Ie=N.min.y,ie=N.isBox3?N.min.z:0;else{let Gt=Math.pow(2,-D);ae=Math.floor(rt.width*Gt),pe=Math.floor(rt.height*Gt),g.isDataArrayTexture?fe=rt.depth:g.isData3DTexture?fe=Math.floor(rt.depth*Gt):fe=1,we=0,Ie=0,ie=0}F!==null?(Ne=F.x,Ke=F.y,lt=F.z):(Ne=0,Ke=0,lt=0);let Qe=Me.convert(A.format),Pe=Me.convert(A.type),ct;A.isData3DTexture?(Ve.setTexture3D(A,0),ct=T.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(Ve.setTexture2DArray(A,0),ct=T.TEXTURE_2D_ARRAY):(Ve.setTexture2D(A,0),ct=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,A.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,A.unpackAlignment);let je=T.getParameter(T.UNPACK_ROW_LENGTH),Nt=T.getParameter(T.UNPACK_IMAGE_HEIGHT),_i=T.getParameter(T.UNPACK_SKIP_PIXELS),Ft=T.getParameter(T.UNPACK_SKIP_ROWS),is=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,rt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,rt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,we),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ie),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ie);let ht=g.isDataArrayTexture||g.isData3DTexture,kt=A.isDataArrayTexture||A.isData3DTexture;if(g.isDepthTexture){let Gt=ye.get(g),Rt=ye.get(A),Lt=ye.get(Gt.__renderTarget),Ba=ye.get(Rt.__renderTarget);ce.bindFramebuffer(T.READ_FRAMEBUFFER,Lt.__webglFramebuffer),ce.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ba.__webglFramebuffer);for(let qn=0;qn<fe;qn++)ht&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ye.get(g).__webglTexture,D,ie+qn),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ye.get(A).__webglTexture,Q,lt+qn)),T.blitFramebuffer(we,Ie,ae,pe,Ne,Ke,ae,pe,T.DEPTH_BUFFER_BIT,T.NEAREST);ce.bindFramebuffer(T.READ_FRAMEBUFFER,null),ce.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(D!==0||g.isRenderTargetTexture||ye.has(g)){let Gt=ye.get(g),Rt=ye.get(A);ce.bindFramebuffer(T.READ_FRAMEBUFFER,le),ce.bindFramebuffer(T.DRAW_FRAMEBUFFER,Re);for(let Lt=0;Lt<fe;Lt++)ht?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Gt.__webglTexture,D,ie+Lt):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Gt.__webglTexture,D),kt?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Rt.__webglTexture,Q,lt+Lt):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Rt.__webglTexture,Q),D!==0?T.blitFramebuffer(we,Ie,ae,pe,Ne,Ke,ae,pe,T.COLOR_BUFFER_BIT,T.NEAREST):kt?T.copyTexSubImage3D(ct,Q,Ne,Ke,lt+Lt,we,Ie,ae,pe):T.copyTexSubImage2D(ct,Q,Ne,Ke,we,Ie,ae,pe);ce.bindFramebuffer(T.READ_FRAMEBUFFER,null),ce.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else kt?g.isDataTexture||g.isData3DTexture?T.texSubImage3D(ct,Q,Ne,Ke,lt,ae,pe,fe,Qe,Pe,rt.data):A.isCompressedArrayTexture?T.compressedTexSubImage3D(ct,Q,Ne,Ke,lt,ae,pe,fe,Qe,rt.data):T.texSubImage3D(ct,Q,Ne,Ke,lt,ae,pe,fe,Qe,Pe,rt):g.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Q,Ne,Ke,ae,pe,Qe,Pe,rt.data):g.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Q,Ne,Ke,rt.width,rt.height,Qe,rt.data):T.texSubImage2D(T.TEXTURE_2D,Q,Ne,Ke,ae,pe,Qe,Pe,rt);T.pixelStorei(T.UNPACK_ROW_LENGTH,je),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Nt),T.pixelStorei(T.UNPACK_SKIP_PIXELS,_i),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ft),T.pixelStorei(T.UNPACK_SKIP_IMAGES,is),Q===0&&A.generateMipmaps&&T.generateMipmap(ct),ce.unbindTexture()},this.initRenderTarget=function(g){ye.get(g).__webglFramebuffer===void 0&&Ve.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?Ve.setTextureCube(g,0):g.isData3DTexture?Ve.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?Ve.setTexture2DArray(g,0):Ve.setTexture2D(g,0),ce.unbindTexture()},this.resetState=function(){C=0,L=0,O=null,ce.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};async function Xc(i){let e=new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t=new DataView(e.buffer).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s=4+t,r=(o,c,l,h=0,u=1,f=1)=>{for(let p=0,x=0;p<o;p++){let v=e[s+p]|(c?e[s+o+p]<<8:0);x+=v>>>1^-(v&1),l[p*u+h]=(c?l instanceof Uint16Array?x&65535:x<<16>>16:l instanceof Uint8Array?x&255:x<<24>>24)*f}s+=c?o*2:o},a=n.m.map(o=>{let c=new Vt,l=new Float32Array(o.v*3),h=new Int8Array(o.v*4);for(let f=0;f<3;f++)r(o.v,!0,l,f,3,n.e/32767);for(let f=0;f<3;f++)r(o.v,!1,h,f,4);if(c.setAttribute("position",new yt(l,3)),c.setAttribute("normal",new Hi(new Vi(h,4),3,0,!0)),o.c){let f=new Uint8Array(o.v*4).fill(255);for(let p=0;p<3;p++)r(o.v,!1,f,p,4);c.setAttribute("color",new Hi(new Vi(f,4),3,0,!0))}if(o.u){let f=new Float32Array(o.v*2);for(let p=0;p<2;p++)r(o.v,!0,f,p,2,1/1024);c.setAttribute("uv",new yt(f,2))}let u=new Uint16Array(o.i);return r(o.i,!0,u),c.setIndex(new yt(u,1)),c});return n.o.map(([o,c,l,h,u])=>({nom:o,forme:a[c],x:l,y:h,z:u}))}var qc=sl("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");var Ct=document.getElementById("plug"),di=Ct.parentElement,zs=matchMedia("(prefers-reduced-motion: reduce)").matches,Yc=12123950,Fa=()=>di.classList.add("sans3d"),Ut;try{Ut=new Ua({canvas:Ct,alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{Fa(),document.dispatchEvent(new Event("plug-pret"))}if(Ut){let w=function(k,le,Re,g=1,A=!1){k.vertexColors=!0,k.customProgramCacheKey=()=>[le,Re,g,A,k.transmission].join(),k.onBeforeCompile=N=>{f(N),N.fragmentShader=N.fragmentShader.replace("#include <color_fragment>","").replace("#include <emissivemap_fragment>",`
	float bord = vColor.r, jour = .5 + .5 * dot(normalize(vNormal), normalize(vec3(-.45, .62, .64)));
	totalEmissiveRadiance *= mix(${le.toFixed(3)}, ${Re.toFixed(3)} * mix(.22, 1., jour * jour), bord);`).replace("#include <opaque_fragment>",`outgoingLight *= mix(1., ${g.toFixed(2)}, vColor.r) * (1. - .92 * vColor.g)${A?" * vColor.b":""};
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
	{ float eclat = max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b)); gl_FragColor.a = ${k.transmission?"max(gl_FragColor.a, eclat)":"eclat"}; }`)}},ne=function(k){for(let{nom:le,forme:Re,x:g,y:A,z:N}of k){let[,F,D]=le.match(/^([a-z_]+?)_?(\d?)$/),Q=D-1;if(F==="corps"){let pe=new mt(Re,R);M=new mt(Re,C),O=new mt(Re,E),pe.renderOrder=M.renderOrder=9,P.add(pe,M,O);continue}let ae=new mt(Re,F==="fil"?G[Q].mat:F==="contact"?G[Q].or:F.startsWith("texte")?d.encre:F==="cuivre"?d.cuivre:F==="croisillon"?d.croix:d.fluo);ae.position.set(g,A,N),ae.castShadow=ae.receiveShadow=!0,D&&(ae.userData.broche=Q),z.push(ae),P.add(ae)}},Ee=function(){let k=di.clientWidth;We=di.clientHeight;let le=document.createElement("i");le.style.cssText="position:absolute;width:var(--cable)",di.append(le),Je=le.getBoundingClientRect().width*.46,le.remove(),Le.flat().forEach(D=>{D.style.transform=""});let Re=di.getBoundingClientRect(),[g,A]=Le[0].map(D=>D.getBoundingClientRect());K=A.left-g.right,xe=Le.map(([D])=>{let Q=D.getBoundingClientRect();return{haut:We/2-(Q.top-Re.top),bas:We/2-(Q.bottom-Re.top)}}),Ue=Math.min(K*.86/12.9,(We-146)/42.1),q=Math.min(We/2-(g.top-Re.top)-17.5*Ue,We/2-86-21.9*Ue);let N=Math.max(0,Math.floor((k-Ue*32)/2));Ge=k-N*2,Ct.style.cssText=`left:${N}px;width:${Ge}px`,Ut.setPixelRatio(i),Ut.setSize(Ge,We,!1),t.aspect=Ge/We,t.position.z=We/2/Math.tan(Os.degToRad(10)),t.updateProjectionMatrix(),P.scale.setScalar(Ue),h.value=Ue*34,u.value=Ue*7,p.position.set(-34*Ue,48*Ue+q,70*Ue),p.target.position.set(0,q,0),x.position.set(50*Ue,18*Ue,-30*Ue);let F=p.shadow.camera;F.left=F.bottom=-30*Ue,F.right=F.top=30*Ue,F.near=10*Ue,F.far=170*Ue,F.updateProjectionMatrix(),p.shadow.normalBias=Ue*.06,p.shadow.bias=-6e-4},Ye=function(){let k=V.getContext("2d");k.fillStyle="#b8ff2e",k.fillRect(0,0,2048,128),k.fillStyle="#34500a",k.font="750 27px Archivo, sans-serif",k.letterSpacing="3px";let le=new Path2D("M79.41 0L9.99 0L29.99 11.18L57.06 11.18L31.17 33.53L16.5 33.53L21.19 22.36L7.66 22.36L-0 40.59L3.57 44.71L74.7 44.71L100 33.53L48.82 33.53L74.71 11.18Z");for(let Re of[32,96])k.save(),k.translate(58,Re-10.5),k.scale(.47,.47),k.fill(le),k.restore(),k.fillText("CAT.6 U/UTP 4 PAIRES  000 M",118,Re+10);oe.needsUpdate=!0},Be=function(k){let le=Math.min(.05,Math.max(.001,(k-ee)/1e3));he+=((k-Ae>12e3?0:1)-he)*(1-Math.exp(-le*2.5)),Me+=le*1e3*he,ee=k;let Re=1-Math.exp(-le*4.6);if(T.x+=((ce?0:et.x)-T.x)*Re,T.y+=((ce?0:et.y)-T.y)*Re,!ce){Fe.y+=Fe.vy*le*60,Fe.x+=Fe.vx*le*60;let ie=Math.exp(-le*3);Fe.vy*=ie,Fe.vx*=ie;let Ne=Math.round(Fe.y/(Math.PI*2))*Math.PI*2,Ke=Math.abs(Fe.vy)<.012?1-Math.exp(-le*2.6):0;Fe.y+=(Ne-Fe.y)*Ke,Fe.x+=(0-Fe.x)*(1-Math.exp(-le*2.6))}let g=W===null?0:Math.max(0,(k-W)/1e3),A=5,N=.74,F=A*Math.sqrt(1-N*N),D=g>2.6?1:1-Math.exp(-N*A*g)*(Math.cos(F*g)+N*A/F*Math.sin(F*g)),Q=Math.min(1,scrollY/We),ae=q-We*1.08*(1-D)+Math.sin(Me/1400)*Ue*.32;if(Z){let ie=ae+21.5*Ue;Le.forEach(([Ne,Ke],lt)=>{let rt=B((ie-xe[lt].bas+150)/210),Qe=(1-rt)*(K/2-We*.003);Ne.style.transform=Qe>.3?`translateX(${Qe.toFixed(1)}px)`:"",Ke.style.transform=Qe>.3?`translateX(${(-Qe).toFixed(1)}px)`:""}),g>2.6&&(Z=!1)}if(P.position.set(T.x*Ue*1.4,ae,0),P.rotation.set(.16+T.y*.24+Fe.x,-.48+T.x*.62+Math.sin(Me/2300)*.06+Q*2.2+Fe.y+(1-D)*2.6,.09-T.x*.13),l.value.copy(P.position).y+=Ue*6,P.updateMatrixWorld(),m.value.getNormalMatrix(P.matrixWorld),et.la&&!ce&&D>.9&&ft++%3===0){let ie=b();Ct.classList.toggle("prend",ie!==null&&ie!==-2),Ct.classList.toggle("mene",ie===-2),ie!==null&&ie>=0&&ie!==Ve&&document.dispatchEvent(new CustomEvent("note",{detail:ie})),Ve=ie===null?-1:ie,at(ie===null?null:ie===-2?"Suivre le c\xE2ble":ie<0?"Tourner":`Broche ${ie+1}, ${Y[ie]}`)}else!et.la&&ye&&(Ve=-1,at(null),Ct.classList.remove("prend","mene"));G.forEach((ie,Ne)=>{ie.force+=((Ne===Ve&&!ce?1:0)-ie.force)*(1-Math.exp(-le*14)),ie.mat.emissiveIntensity=ie.force*.7,ie.or.emissiveIntensity=.3+ie.force*3}),H.set(0,-18.5,0).applyMatrix4(P.matrixWorld),Te.set(0,-20.6,0).applyMatrix4(P.matrixWorld),se.subVectors(Te,H).normalize();let pe=-We/2-40,fe=Math.max(40,H.y-pe),we=H.clone().addScaledVector(se,fe*.55);de||(ve.copy(we),de=!0);for(let ie=0;ie<3;ie++)be.addScaledVector(we.clone().sub(ve),150*le/3).multiplyScalar(Math.exp(-9*le/3)),ve.addScaledVector(be,le/3);zs&&ve.copy(we);let Ie=new Gi(H,ve,new U(0,pe+fe*.5,0),new U(0,pe,0));Se.geometry.dispose(),Se.geometry=new ws(Ie,48,Je,20),oe.repeat.x=fe/(Je*2.17*32),Ut.render(e,t)},$e=function(k){ge=k;let le=J[k][1];i=J[k][0],O.material=le?L:E,M.visible=!le,R.envMapIntensity=le?S*.5:S,Ut.transmissionResolutionScale=i>1.5?.8:1},ts=function(k){$e(k),Ee(),fn(800)},mi=function(k){if(document.hidden||k<on){Zt=0,gt=[];return}if(!Zt++){pi=k;return}if(k-pi<1e3||Zt<4||!gt.length)return;let le=(k-pi)/(Zt-1),Re=gt.sort((g,A)=>g-A)[gt.length>>1];if(Zt=0,gt=[],le>22&&Re>Math.max(26,le*.9)){if(ge===J.length-1){le>70&&(_e=!0,Fa());return}nt&&(ze=ge+1,nt=!1),ts(ge+1)}else ge>ze&&++es>5&&(ts(ge-1),nt=!0)},Vs=function(k){if(fi||document.hidden)return;let le=fi=St.fenceSync(St.SYNC_GPU_COMMANDS_COMPLETE,0);if(!le)return;St.flush();let Re=()=>{let g=St.clientWaitSync(le,0,0);if(g===St.TIMEOUT_EXPIRED){setTimeout(Re,1);return}St.deleteSync(le),fi=null,g!==St.WAIT_FAILED&&gt.push(performance.now()-k)};setTimeout(Re,1)};Ct.addEventListener("webglcontextlost",k=>{k.preventDefault(),Fa()});let i=Math.min(devicePixelRatio,2);Ut.setPixelRatio(i),Ut.toneMapping=Yr,Ut.shadowMap.enabled=!0,Ut.shadowMap.type=Or;let e=new zi,t=new wt(20,1,10,2e4),n=document.createElement("canvas");n.width=n.height=64;{let k=n.getContext("2d"),le=k.createImageData(64,64),Re=g=>{let A=Math.min(1,(1-Math.abs(g/31.5-1))*2.4);return A*A*(3-2*A)};for(let g=0;g<4096;g++)le.data.fill(255,g*4,g*4+3),le.data[g*4+3]=255*Re(g%64)*Re(g>>6);k.putImageData(le,0,0)}let s=new ni(n),r=(k,le,Re=.006,g=256)=>{let A=new zi;A.add(new mt(new Hn(48,48,48),new Vn({color:k,side:Mt})));for(let[D,Q,ae,pe,fe,we,Ie,ie=0]of le){let Ne=new mt(new ii(D,Q),new Vn({color:new Xe(Ie??16777210).multiplyScalar(we),map:s,transparent:!0,blending:Is,depthWrite:!1,side:Jt}));Ne.position.set(ae,pe,fe),Ne.lookAt(0,0,0),Ne.rotateZ(ie),A.add(Ne)}let N=new Qi(Ut),F=N.fromScene(A,Re,.1,100,{size:g}).texture;return N.dispose(),F};e.environment=r(1845025,[[16,26,-16,8,10,8],[5,28,17,1,8,8],[26,10,0,19,3,7],[14,16,8,-4,-18,4],[30,30,0,-20,0,1,12123950]]),e.environmentIntensity=.6;let a=[];for(let[k,le]of[[-62,.5],[-34,1.1],[-6,.7],[22,1.7],[50,1.1]])for(let Re of[-90,-30,30,90,180]){let g=k*Math.PI/180,A=Re*Math.PI/180;a.push([26,6.5,Math.cos(g)*Math.sin(A)*21,Math.sin(g)*21,Math.cos(g)*Math.cos(A)*21,le*(Re===-30?1.15:Re===30?.85:.7),16774370])}let o=r(3812380,a),c=r(197892,[[.4,34,-17,-2,11.5,5,,.3],[2.4,34,-14,-2,14.6,.9,,.3],[.4,34,18,-2,9,4.2,,.3],[2.4,34,15,-2,13.2,.8,,.3],[.35,34,1,0,20,3.2,,.3],[.5,34,-8,3,-18,4,,.2],[34,1.3,0,19,7,6],[34,7,0,20,-6,.8],[1.4,34,-21,0,-5,.9],[1.4,34,21,0,-5,.8],[26,26,0,-20,0,.5,12123950]],.004,512),l={value:new U},h={value:1},u={value:1},f=(k,le=h)=>{Object.assign(k.uniforms,{centre:l,portee:le}),k.fragmentShader=k.fragmentShader.replace("#include <envmap_physical_pars_fragment>",`uniform vec3 centre;
uniform float portee;
`+ke.envmap_physical_pars_fragment.replace("reflectVec = inverseTransformDirection( reflectVec, viewMatrix );","reflectVec = inverseTransformDirection( reflectVec, viewMatrix ) + ( cameraPosition - vViewPosition - centre ) / portee;"))},p=new Wi(16777215,1.6),x=new Wi(14483430,.9);p.castShadow=!0,p.shadow.mapSize.set(1024,1024),p.shadow.radius=5,e.add(p,p.target,x);let v=(k,le,Re=0)=>(k.vertexColors=!0,k.onBeforeCompile=g=>{f(g,le),g.fragmentShader=g.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance *= vColor.rgb;`),Re&&(g.vertexShader=g.vertexShader.replace("void main() {",`varying vec3 vMat;
void main() {
	vMat = position;`),g.fragmentShader=g.fragmentShader.replace("void main() {",`varying vec3 vMat;
float brin(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float grain(vec3 p) { vec3 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); vec2 e = vec2(0, 1);
	return mix(mix(mix(brin(i), brin(i + e.yxx), f.x), mix(brin(i + e.xyx), brin(i + e.yyx), f.x), f.y), mix(mix(brin(i + e.xxy), brin(i + e.yxy), f.x), mix(brin(i + e.xyy), brin(i + e.yyy), f.x), f.y), f.z); }
void main() {`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
	{ vec3 p = vMat * 5.5 + 200.; float o = grain(p); vec2 e = vec2(.35, 0);
	normal = normalize(normal - ${Re.toFixed(3)} * (normalMatrix_f * (vec3(grain(p + e.xyy), grain(p + e.yxy), grain(p + e.yyx)) - o))); }`).replace("varying vec3 vMat;",`varying vec3 vMat;
uniform mat3 normalMatrix_f;`),g.uniforms.normalMatrix_f=m)},k.customProgramCacheKey=()=>`${le===u} ${Re}`,k),m={value:new He},d={fluo:v(new Tn({color:Yc,roughness:.52,clearcoat:.4,clearcoatRoughness:.34,envMap:e.environment,envMapIntensity:.5,emissive:Yc,emissiveIntensity:.13,toneMapped:!1}),h,.8),encre:v(new En({color:3494666,roughness:.55})),or:v(new En({color:new Xe(1,.7,.245),metalness:1,roughness:.15,envMap:o,envMapIntensity:1.05,emissive:6963968,emissiveIntensity:.3}),u),cuivre:v(new En({color:15767658,metalness:1,roughness:.3,emissive:4856840,emissiveIntensity:.5})),croix:v(new En({color:15133926,roughness:.5}))},E=new Tn({color:16777215,roughness:.012,ior:1.5,transmission:1,thickness:2.2,envMap:c,envMapIntensity:1.9,emissive:15269874,emissiveIntensity:1});w(E,.012,1.15);{let k=E.onBeforeCompile;E.onBeforeCompile=le=>{k(le),le.fragmentShader=le.fragmentShader.replace("#include <transmission_pars_fragment>",ke.transmission_pars_fragment.replace("return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );","return textureLod( transmissionSamplerMap, fragCoord.xy, 0. );"))}}let S=1.5,R=new Tn({color:0,roughness:.06,ior:1.5,envMap:c,envMapIntensity:S,side:Mt,depthWrite:!1,toneMapped:!1,emissive:15269874,emissiveIntensity:1,blending:Br,blendSrc:zr,blendDst:Pi});w(R,.005,.5,.3);let C=R.clone();C.side=Xt,w(C,.006,.75,.5,!0);let L=R.clone();L.side=Xt,L.transparent=L.toneMapped=!0,L.envMapIntensity=.7,w(L,.006,.75);let O=null,M=null,y=Ut.setClearColor;Ut.setClearColor=(k,le)=>k===16777215&&le===.5?y(0,0):y(k,le);let P=new vn,z=[],G=[],Y=["blanc-orange","orange","blanc-vert","bleu","blanc-bleu","vert","blanc-marron","marron"],$=[["#f7f7f2","#ff7a1a"],["#ff7a1a"],["#f7f7f2","#1fa445"],["#1f63e8"],["#f7f7f2","#1f63e8"],["#1fa445"],["#f7f7f2","#8a5327"],["#8a5327"]],X=(k,le)=>{let Re=document.createElement("canvas");Re.width=Re.height=128;let g=Re.getContext("2d");g.fillStyle=k,g.fillRect(0,0,128,128),g.fillStyle=le;for(let N of[-128,0,128])g.beginPath(),g.moveTo(N,0),g.lineTo(N+46,0),g.lineTo(N+174,128),g.lineTo(N+128,128),g.fill();let A=new ni(Re);return A.colorSpace=Tt,A.wrapS=A.wrapT=ei,A.repeat.set(1,1/2.7),A.anisotropy=4,A};$.forEach(([k,le],Re)=>G.push({mat:v(new Tn({roughness:.34,clearcoat:.5,clearcoatRoughness:.25,color:le?16777215:k,map:le?X(k,le):null,emissive:le||k,emissiveIntensity:0})),or:v(d.or.clone(),u),force:0})),e.add(P);let V=document.createElement("canvas");V.width=2048,V.height=128;let oe=new ni(V);oe.colorSpace=Tt,oe.wrapS=oe.wrapT=ei,oe.anisotropy=8;let me=new Tn({toneMapped:!1,map:oe,emissiveMap:oe,emissive:16777215,emissiveIntensity:.24,roughness:.42,clearcoat:.4,clearcoatRoughness:.4}),Se=new mt(new Vt,me);Se.receiveShadow=!0,e.add(Se);let Ge=1,We=1,Ue=1,Je=10,q=0,K=0,xe=[],Le=[...document.querySelectorAll(".nom > span")].map(k=>[...k.children]),et={x:0,y:0,la:!1},T={x:0,y:0},Fe={x:0,y:0,vx:0,vy:0},Oe=new Rs,De=new Ce,ce=null,tt=null,ye=null,Ve=-1,ft=0;addEventListener("pointermove",k=>{if(et.x=k.clientX/innerWidth*2-1,et.y=k.clientY/innerHeight*2-1,et.la=k.target===Ct,et.cx=k.clientX,et.cy=k.clientY,ce&&k.pointerId===ce.id){let le=k.clientX-ce.x,Re=k.clientY-ce.y;Fe.vy=le*.011,Fe.vx=Re*.007,Fe.y+=Fe.vy,Fe.x=Os.clamp(Fe.x+Fe.vx,-.9,.9),ce.x=k.clientX,ce.y=k.clientY}},{passive:!0});let at=k=>{k!==ye&&(ye=k,document.dispatchEvent(new CustomEvent("bulle",{detail:k})))},b=()=>{let k=Ct.getBoundingClientRect();De.set((et.cx-k.left)/k.width*2-1,1-(et.cy-k.top)/k.height*2),Oe.setFromCamera(De,t);let le=Oe.intersectObjects(P.children,!1).filter(Re=>Re.object.isMesh);return le.length?le.find(Re=>z.includes(Re.object))?.object.userData.broche??-1:Oe.intersectObject(Se,!1).length?-2:null};Ct.addEventListener("pointerdown",k=>{if(k.button)return;et.cx=k.clientX,et.cy=k.clientY;let le=b();if(le!==null){if(le===-2){tt={x:k.clientX,y:k.clientY};return}ce={id:k.pointerId,x:k.clientX,y:k.clientY};try{Ct.setPointerCapture(k.pointerId)}catch{}Ct.classList.add("tient"),document.body.classList.add("occupe"),k.pointerType==="mouse"&&k.preventDefault()}});let _=k=>{tt&&Math.hypot(k.clientX-tt.x,k.clientY-tt.y)<6&&document.dispatchEvent(new Event("suivre")),tt=null,!(!ce||k.pointerId!==ce.id)&&(ce=null,Ct.classList.remove("tient"),document.body.classList.remove("occupe"))};Ct.addEventListener("pointerup",_),Ct.addEventListener("pointercancel",_),Ct.addEventListener("pointerleave",()=>{et.la=!1});let B=k=>{let le=Os.clamp(k,0,1);return le*le*(3-2*le)},W=zs?-1e9:null,Z=!zs&&!document.body.dataset.depart&&scrollY<40,H=new U,Te=new U,se=new U,ve=new U,be=new U,ee=0,de=!1,Ae=performance.now(),Me=0,he=1,I=!1,te=!0,re=!1,_e=!1,j=i,J=[[j,!1],...j>1.5?[[1.5,!1]]:[],[Math.min(j,1.5),!0],...j>1?[[1,!0]]:[]],ge=0,ze=0,nt=!1,St=Ut.getContext(),gt=[],fi=null,on=0,Zt=0,pi=0,es=0,fn=k=>{gt=[],Zt=es=0,on=performance.now()+k},ns=k=>{if(!te||_e){re=!1;return}let le=k-Ae;if(le>15e3&&!ce){re=!1;return}if(le>3e3&&!ce)Zt=0,gt=[],k-ee>30&&Be(k);else{let Re=performance.now();Be(k),Vs(Re),mi(k)}requestAnimationFrame(ns)},gi=()=>{I&&!re&&!zs&&(re=!0,requestAnimationFrame(ns))},Oa=()=>{Ae=performance.now(),gi()};for(let k of["pointermove","pointerdown","scroll","keydown","touchstart","focus","depart"])addEventListener(k,Oa,{passive:!0,capture:!0});new IntersectionObserver(([k])=>{te=k.isIntersecting,te?gi():at(null)}).observe(di),new ResizeObserver(()=>{I&&(Ae=performance.now(),fn(1200),Ee(),gi(),zs&&Be(performance.now()))}).observe(di);let Hs=()=>{W===null&&(W=performance.now()+(Z?560:0))};document.addEventListener("visibilitychange",()=>fn(1200)),Promise.all([Xc(qc),document.fonts.ready]).then(([k])=>{ne(k),Ye(),$e(0),Ee(),fn(1500),I=!0,document.body.dataset.depart&&Hs(),document.addEventListener("depart",Hs),Ae=performance.now(),Be(performance.now()),document.body.dataset.plug="ok",document.dispatchEvent(new Event("plug-pret")),gi()}).catch(k=>{console.warn(k),Fa(),document.dispatchEvent(new Event("plug-pret"))})}
