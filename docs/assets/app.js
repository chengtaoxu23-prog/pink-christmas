import{a as tr,c as on,d as Kh,e as wf,f as Rn,g as rl,i as ir,j as Tf,l as Ef,m as Af,n as Rf}from"./chunks/chunk-JZURHYL2.js";var pp=0,Fu=1,mp=2;var ho=1,gp=2,zr=3,hs=0,ri=1,Qt=2,zn=0,us=1,Si=2,Uu=3,Ou=4,_p=5;var Fs=100,xp=101,vp=102,yp=103,bp=104,Mp=200,Sp=201,wp=202,Tp=203,ku=204,Bu=205,Ep=206,Ap=207,Rp=208,Cp=209,Pp=210,Ip=211,Lp=212,Dp=213,Np=214,Ul=0,Ol=1,kl=2,Mr=3,Bl=4,zl=5,Hl=6,Gl=7,mc=0,Fp=1,Up=2,_n=0,uo=1,fo=2,po=3,Us=4,mo=5,go=6,_o=7;var zu=300,Os=301,Hr=302,gc=303,_c=304,Sr=1e3,cn=1001,Vl=1002,jt=1003,Op=1004;var xo=1005;var si=1006,xc=1007;var Hn=1008;var Ei=1009,Hu=1010,Gu=1011,Gr=1012,vc=1013,Qi=1014,Wi=1015,Xt=1016,yc=1017,bc=1018,ks=1020,Vu=35902,Wu=35899,Xu=1021,qu=1022,en=1023,Un=1026,Gn=1027,Mc=1028,Sc=1029,ds=1030,wc=1031;var Tc=1033,vo=33776,yo=33777,bo=33778,Mo=33779,Ec=35840,Ac=35841,Rc=35842,Cc=35843,Pc=36196,Ic=37492,Lc=37496,Dc=37488,Nc=37489,So=37490,Fc=37491,Uc=37808,Oc=37809,kc=37810,Bc=37811,zc=37812,Hc=37813,Gc=37814,Vc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,Zc=37820,$c=37821,Jc=36492,Kc=36494,jc=36495,Qc=36283,eh=36284,wo=36285,th=36286;var Ra=2300,Wl=2301,Nl=2302,Mu=2303,Su=2400,wu=2401,Tu=2402;var kp=3200;var To=0,Bp=1,Vn="",ni="srgb",Ca="srgb-linear",Pa="linear",_t="srgb";var Fl=7680;var zp=519,Hp=512,Gp=513,Vp=514,Yu=515,Wp=516,Xp=517,Zu=518,$u=519,Ju=35044;var Ku="300 es",Hi=2e3,wr=2001;function ag(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function og(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qp(){let n=Ia("canvas");return n.style.display="block",n}var Cf={},Tr=null;function La(...n){let e="THREE."+n.shift();Tr?Tr("log",e,...n):console.log(e,...n)}function Yp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=Yp(n);let e="THREE."+n.shift();if(Tr)Tr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qe(...n){n=Yp(n);let e="THREE."+n.shift();if(Tr)Tr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function As(...n){let e=n.join(" ");e in Cf||(Cf[e]=!0,Xe(...n))}function Zp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var $p={[Ul]:Ul,[kl]:Hl,[Bl]:Bl,[Mr]:zl,[Ol]:Ol,[Hl]:kl,[Gl]:Gl,[zl]:Mr},un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pf=1234567,wa=Math.PI/180,Er=180/Math.PI;function Wn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hi[n&255]+hi[n>>8&255]+hi[n>>16&255]+hi[n>>24&255]+"-"+hi[e&255]+hi[e>>8&255]+"-"+hi[e>>16&15|64]+hi[e>>24&255]+"-"+hi[t&63|128]+hi[t>>8&255]+"-"+hi[t>>16&255]+hi[t>>24&255]+hi[i&255]+hi[i>>8&255]+hi[i>>16&255]+hi[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function ju(n,e){return(n%e+e)%e}function lg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function cg(n,e,t){return n!==e?(t-n)/(e-n):0}function Ta(n,e,t){return(1-t)*n+t*e}function hg(n,e,t,i){return Ta(n,e,1-Math.exp(-t*i))}function ug(n,e=1){return e-Math.abs(ju(n,e*2)-e)}function dg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function fg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function pg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function mg(n,e){return n+Math.random()*(e-n)}function gg(n){return n*(.5-Math.random())}function _g(n){n!==void 0&&(Pf=n);let e=Pf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xg(n){return n*wa}function vg(n){return n*Er}function yg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function bg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Qu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Mg(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ih(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ed(n,e){if(e.constructor===Float32Array)return n;let t=ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function td(n,e){if(e.constructor===Float32Array)return n;let t=ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ei={DEG2RAD:wa,RAD2DEG:Er,generateUUID:Wn,clamp:et,euclideanModulo:ju,mapLinear:lg,inverseLerp:cg,lerp:Ta,damp:hg,pingpong:ug,smoothstep:dg,smootherstep:fg,randInt:pg,randFloat:mg,randFloatSpread:gg,seededRandom:_g,degToRad:xg,radToDeg:vg,isPowerOfTwo:yg,ceilPowerOfTwo:bg,floorPowerOfTwo:Qu,setQuaternionFromProperEuler:Mg,normalize:td,denormalize:ed},od=class od{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};od.prototype.isVector2=!0;var ee=od,dn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+_*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ld=class ld{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(If.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(If.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jh.copy(this).projectOnVector(e),this.sub(jh)}reflect(e){return this.sub(jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ld.prototype.isVector3=!0;var D=ld,jh=new D,If=new dn,cd=class cd{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],_=s[0],m=s[3],g=s[6],v=s[1],M=s[4],b=s[7],E=s[2],T=s[5],x=s[8];return r[0]=a*_+o*v+l*E,r[3]=a*m+o*M+l*T,r[6]=a*g+o*b+l*x,r[1]=c*_+h*v+u*E,r[4]=c*m+h*M+u*T,r[7]=c*g+h*b+u*x,r[2]=d*_+f*v+p*E,r[5]=d*m+f*M+p*T,r[8]=d*g+f*b+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return As("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qh.makeScale(e,t)),this}rotate(e){return As("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qh.makeRotation(-e)),this}translate(e,t){return As("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};cd.prototype.isMatrix3=!0;var Ze=cd,Qh=new Ze,Lf=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Df=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sg(){let n={enabled:!0,workingColorSpace:Ca,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?Pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ca]:{primaries:e,whitePoint:i,transfer:Pa,toXYZ:Lf,fromXYZ:Df,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Lf,fromXYZ:Df,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),n}var st=Sg();function Fn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var nr,Xl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{nr===void 0&&(nr=Ia("canvas")),nr.width=e.width,nr.height=e.height;let s=nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=nr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fn(t[i]/255)*255):t[i]=Fn(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wg=0,Ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(eu(s[a].image)):r.push(eu(s[a]))}else r=eu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function eu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var Tg=0,tu=new D,yi=class n extends un{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=cn,s=cn,r=si,a=Hn,o=en,l=Ei,c=n.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Wn(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tu).x}get height(){return this.source.getSize(tu).y}get depth(){return this.source.getSize(tu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sr:e.x=e.x-Math.floor(e.x);break;case cn:e.x=e.x<0?0:1;break;case Vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sr:e.y=e.y-Math.floor(e.y);break;case cn:e.y=e.y<0?0:1;break;case Vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yi.DEFAULT_IMAGE=null;yi.DEFAULT_MAPPING=zu;yi.DEFAULT_ANISOTROPY=1;var hd=class hd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(f+1)/2,E=(g+1)/2,T=(h+d)/4,x=(u+_)/4,y=(p+m)/4;return M>b&&M>E?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=x/i):b>E?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=T/s,r=y/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=y/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hd.prototype.isVector4=!0;var At=hd,ql=class extends un{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new yi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ar(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends ql{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Da=class extends yi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends yi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pc=class pc{constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,p,_,m)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eg,e,Ag)}lookAt(e,t,i){let s=this.elements;return Ii.subVectors(e,t),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),Qn.crossVectors(i,Ii),Qn.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),Qn.crossVectors(i,Ii)),Qn.normalize(),al.crossVectors(Ii,Qn),s[0]=Qn.x,s[4]=al.x,s[8]=Ii.x,s[1]=Qn.y,s[5]=al.y,s[9]=Ii.y,s[2]=Qn.z,s[6]=al.z,s[10]=Ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],_=i[6],m=i[10],g=i[14],v=i[3],M=i[7],b=i[11],E=i[15],T=s[0],x=s[4],y=s[8],R=s[12],A=s[1],P=s[5],I=s[9],N=s[13],L=s[2],B=s[6],V=s[10],k=s[14],ne=s[3],X=s[7],j=s[11],ie=s[15];return r[0]=a*T+o*A+l*L+c*ne,r[4]=a*x+o*P+l*B+c*X,r[8]=a*y+o*I+l*V+c*j,r[12]=a*R+o*N+l*k+c*ie,r[1]=h*T+u*A+d*L+f*ne,r[5]=h*x+u*P+d*B+f*X,r[9]=h*y+u*I+d*V+f*j,r[13]=h*R+u*N+d*k+f*ie,r[2]=p*T+_*A+m*L+g*ne,r[6]=p*x+_*P+m*B+g*X,r[10]=p*y+_*I+m*V+g*j,r[14]=p*R+_*N+m*k+g*ie,r[3]=v*T+M*A+b*L+E*ne,r[7]=v*x+M*P+b*B+E*X,r[11]=v*y+M*I+b*V+E*j,r[15]=v*R+M*N+b*k+E*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],v=l*f-c*d,M=o*f-c*u,b=o*d-l*u,E=a*f-c*h,T=a*d-l*h,x=a*u-o*h;return t*(_*v-m*M+g*b)-i*(p*v-m*E+g*T)+s*(p*M-_*E+g*x)-r*(p*b-_*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],v=t*o-i*a,M=t*l-s*a,b=t*c-r*a,E=i*l-s*o,T=i*c-r*o,x=s*c-r*l,y=h*_-u*p,R=h*m-d*p,A=h*g-f*p,P=u*m-d*_,I=u*g-f*_,N=d*g-f*m,L=v*N-M*I+b*P+E*A-T*R+x*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return e[0]=(o*N-l*I+c*P)*B,e[1]=(s*I-i*N-r*P)*B,e[2]=(_*x-m*T+g*E)*B,e[3]=(d*T-u*x-f*E)*B,e[4]=(l*A-a*N-c*R)*B,e[5]=(t*N-s*A+r*R)*B,e[6]=(m*b-p*x-g*M)*B,e[7]=(h*x-d*b+f*M)*B,e[8]=(a*I-o*A+c*y)*B,e[9]=(i*A-t*I-r*y)*B,e[10]=(p*T-_*b+g*v)*B,e[11]=(u*b-h*T-f*v)*B,e[12]=(o*R-a*P-l*y)*B,e[13]=(t*P-i*R+s*y)*B,e[14]=(_*M-p*E-m*v)*B,e[15]=(h*E-u*M+d*v)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,m=a*u,g=o*u,v=l*c,M=l*h,b=l*u,E=i.x,T=i.y,x=i.z;return s[0]=(1-(_+g))*E,s[1]=(f+b)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(d+g))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(p+M)*x,s[9]=(m-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),l=sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zi.copy(this);let c=1/a,h=1/o,u=1/l;return Zi.elements[0]*=c,Zi.elements[1]*=c,Zi.elements[2]*=c,Zi.elements[4]*=h,Zi.elements[5]*=h,Zi.elements[6]*=h,Zi.elements[8]*=u,Zi.elements[9]*=u,Zi.elements[10]*=u,t.setFromRotationMatrix(Zi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Hi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Hi)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===wr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Hi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Hi)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===wr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};pc.prototype.isMatrix4=!0;var ft=pc,sr=new D,Zi=new ft,Eg=new D(0,0,0),Ag=new D(1,1,1),Qn=new D,al=new D,Ii=new D,Nf=new ft,Ff=new dn,fn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ff.setFromEuler(this),this.setFromQuaternion(Ff,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rg=0,Uf=new D,rr=new dn,Cn=new ft,ol=new D,pa=new D,Cg=new D,Pg=new dn,Of=new D(1,0,0),kf=new D(0,1,0),Bf=new D(0,0,1),zf={type:"added"},Ig={type:"removed"},ar={type:"childadded",child:null},iu={type:"childremoved",child:null},kt=class n extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new fn,i=new dn,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ze}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(Of,e)}rotateY(e){return this.rotateOnAxis(kf,e)}rotateZ(e){return this.rotateOnAxis(Bf,e)}translateOnAxis(e,t){return Uf.copy(e).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Of,e)}translateY(e){return this.translateOnAxis(kf,e)}translateZ(e){return this.translateOnAxis(Bf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ol.copy(e):ol.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(pa,ol,this.up):Cn.lookAt(ol,pa,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Cn),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zf),ar.child=e,this.dispatchEvent(ar),ar.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ig),iu.child=e,this.dispatchEvent(iu),iu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zf),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,e,Cg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,Pg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};kt.DEFAULT_UP=new D(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var St=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lg={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new St;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},ll={h:0,s:0,l:0};function nu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=ju(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=nu(a,r,e+1/3),this.g=nu(a,r,e),this.b=nu(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=ni){function i(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){let i=Jp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return st.workingToColorSpace(ui.copy(this),e),Math.round(et(ui.r*255,0,255))*65536+Math.round(et(ui.g*255,0,255))*256+Math.round(et(ui.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(ui.copy(this),t);let i=ui.r,s=ui.g,r=ui.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(ui.copy(this),t),e.r=ui.r,e.g=ui.g,e.b=ui.b,e}getStyle(e=ni){st.workingToColorSpace(ui.copy(this),e);let t=ui.r,i=ui.g,s=ui.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(ll);let i=Ta(es.h,ll.h,t),s=Ta(es.s,ll.s,t),r=Ta(es.l,ll.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new Pe;Pe.NAMES=Jp;var Na=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rs=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$i=new D,Pn=new D,su=new D,In=new D,or=new D,lr=new D,Hf=new D,ru=new D,au=new D,ou=new D,lu=new At,cu=new At,hu=new At,Nn=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),$i.subVectors(e,t),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){$i.subVectors(s,t),Pn.subVectors(i,t),su.subVectors(e,t);let a=$i.dot($i),o=$i.dot(Pn),l=$i.dot(su),c=Pn.dot(Pn),h=Pn.dot(su),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return lu.setScalar(0),cu.setScalar(0),hu.setScalar(0),lu.fromBufferAttribute(e,t),cu.fromBufferAttribute(e,i),hu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lu,r.x),a.addScaledVector(cu,r.y),a.addScaledVector(hu,r.z),a}static isFrontFacing(e,t,i,s){return $i.subVectors(i,t),Pn.subVectors(e,t),$i.cross(Pn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $i.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),$i.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;or.subVectors(s,i),lr.subVectors(r,i),ru.subVectors(e,i);let l=or.dot(ru),c=lr.dot(ru);if(l<=0&&c<=0)return t.copy(i);au.subVectors(e,s);let h=or.dot(au),u=lr.dot(au);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(or,a);ou.subVectors(e,r);let f=or.dot(ou),p=lr.dot(ou);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(lr,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Hf.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Hf,o);let g=1/(m+_+d);return a=_*g,o=d*g,t.copy(i).addScaledVector(or,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ji):Ji.fromBufferAttribute(r,a),Ji.applyMatrix4(e.matrixWorld),this.expandByPoint(Ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cl.copy(i.boundingBox)),cl.applyMatrix4(e.matrixWorld),this.union(cl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ji),Ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),hl.subVectors(this.max,ma),cr.subVectors(e.a,ma),hr.subVectors(e.b,ma),ur.subVectors(e.c,ma),ts.subVectors(hr,cr),is.subVectors(ur,hr),Ss.subVectors(cr,ur);let t=[0,-ts.z,ts.y,0,-is.z,is.y,0,-Ss.z,Ss.y,ts.z,0,-ts.x,is.z,0,-is.x,Ss.z,0,-Ss.x,-ts.y,ts.x,0,-is.y,is.x,0,-Ss.y,Ss.x,0];return!uu(t,cr,hr,ur,hl)||(t=[1,0,0,0,1,0,0,0,1],!uu(t,cr,hr,ur,hl))?!1:(ul.crossVectors(ts,is),t=[ul.x,ul.y,ul.z],uu(t,cr,hr,ur,hl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ln=[new D,new D,new D,new D,new D,new D,new D,new D],Ji=new D,cl=new pn,cr=new D,hr=new D,ur=new D,ts=new D,is=new D,Ss=new D,ma=new D,hl=new D,ul=new D,ws=new D;function uu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ws.fromArray(n,r);let o=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=e.dot(ws),c=t.dot(ws),h=i.dot(ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Vt=new D,dl=new ee,Dg=0,Wt=class extends un{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ju,this.updateRanges=[],this.gpuType=Wi,this.version=0,this._normalizationScale=e!==void 0?ih(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)dl.fromBufferAttribute(this,t),dl.applyMatrix3(e),this.setXY(t,dl.x,dl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ed(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):td(e,this.array)}};var Fa=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ua=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Be=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ng=new pn,ga=new D,du=new D,On=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ng.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);let t=ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ga,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(du.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(du)),this.expandByPoint(ga.copy(e.center).sub(du))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fg=0,zi=new ft,fu=new kt,dr=new D,Li=new pn,_a=new pn,Kt=new D,ut=class n extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ag(e)?Ua:Fa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zi.makeRotationFromQuaternion(e),this.applyMatrix4(zi),this}rotateX(e){return zi.makeRotationX(e),this.applyMatrix4(zi),this}rotateY(e){return zi.makeRotationY(e),this.applyMatrix4(zi),this}rotateZ(e){return zi.makeRotationZ(e),this.applyMatrix4(zi),this}translate(e,t,i){return zi.makeTranslation(e,t,i),this.applyMatrix4(zi),this}scale(e,t,i){return zi.makeScale(e,t,i),this.applyMatrix4(zi),this}lookAt(e){return fu.lookAt(e),fu.updateMatrix(),this.applyMatrix4(fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Be(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Li.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Li.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Li.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];_a.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(Li.min,_a.min),Li.expandByPoint(Kt),Kt.addVectors(Li.max,_a.max),Li.expandByPoint(Kt)):(Li.expandByPoint(_a.min),Li.expandByPoint(_a.max))}Li.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kt.fromBufferAttribute(o,c),l&&(dr.fromBufferAttribute(e,c),Kt.add(dr)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Wt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new D,l[R]=new D;let h=new D,u=new D,d=new D,f=new ee,p=new ee,_=new ee,m=new D,g=new D;function v(R,A,P){c[R]=c[A]=c[P]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,P),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,P),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let I=1/(p.x*_.y-_.x*p.y);isFinite(I)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(I),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(I),o[R].add(m),o[A].add(m),o[P].add(m),l[R].add(g),l[A].add(g),l[P].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,A=M.length;R<A;++R){let P=M[R],I=P.start,N=P.count;for(let L=I,B=I+N;L<B;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let b=new D,E=new D,T=new D,x=new D;function y(R){T.fromBufferAttribute(s,R),x.copy(T);let A=o[R];b.copy(A),b.sub(T.multiplyScalar(T.dot(A))).normalize(),E.crossVectors(x,A);let I=E.dot(l[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,I)}for(let R=0,A=i.count;R<A;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Wt(d,h,u)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ju,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Gf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Wn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var vi=new D,Oa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?ih(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)vi.fromBufferAttribute(this,t),vi.applyMatrix4(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vi.fromBufferAttribute(this,t),vi.applyNormalMatrix(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vi.fromBufferAttribute(this,t),vi.transformDirection(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){La("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){La("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ed(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):td(e,this.data.array)}},pu=new D,Ug=new D,Og=new Ze,Di=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=pu.subVectors(i,t).cross(Ug.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(pu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Og.getNormalMatrix(e),s=this.coplanarPoint(pu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kg=0,Ki=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=us,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ku,this.blendDst=Bu,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fl,this.stencilZFail=Fl,this.stencilZPass=Fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Di().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ee().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pr=class extends Ki{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fr,xa=new D,pr=new D,mr=new D,gr=new ee,va=new ee,Kp=new ft,fl=new D,ya=new D,pl=new D,Vf=new ee,mu=new ee,Wf=new ee,ka=class extends kt{constructor(e=new Pr){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Zl(t,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new Oa(i,3,0,!1)),fr.setAttribute("uv",new Oa(i,2,3,!1))}this.geometry=fr,this.material=e,this.center=new ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),Kp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ml(fl.set(-.5,-.5,0),mr,a,pr,s,r),ml(ya.set(.5,-.5,0),mr,a,pr,s,r),ml(pl.set(.5,.5,0),mr,a,pr,s,r),Vf.set(0,0),mu.set(1,0),Wf.set(1,1);let o=e.ray.intersectTriangle(fl,ya,pl,!1,xa);if(o===null&&(ml(ya.set(-.5,.5,0),mr,a,pr,s,r),mu.set(0,1),o=e.ray.intersectTriangle(fl,pl,ya,!1,xa),o===null))return;let l=e.ray.origin.distanceTo(xa);l<e.near||l>e.far||t.push({distance:l,point:xa.clone(),uv:Nn.getInterpolation(xa,fl,ya,pl,Vf,mu,Wf,new ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ml(n,e,t,i,s,r){gr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(va.x=r*gr.x-s*gr.y,va.y=s*gr.x+r*gr.y):va.copy(gr),n.copy(e),n.x+=va.x,n.y+=va.y,n.applyMatrix4(Kp)}var Dn=new D,gu=new D,gl=new D,_l=new D,Ir=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gu.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),_l.copy(this.origin).sub(gu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(gl),o=_l.dot(this.direction),l=-_l.dot(gl),c=_l.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gu).addScaledVector(gl,d),f}intersectSphere(e,t){if(e.radius<0)return null;Dn.subVectors(e.center,this.origin);let i=Dn.dot(this.direction),s=Dn.dot(Dn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=i.x-a.x,v=i.y-a.y,M=i.z-a.z,b=Math.abs(l),E=Math.abs(c),T=Math.abs(h),x,y,R,A,P,I,N,L,B,V,k,ne;if(b>=E&&b>=T?(R=l,I=u,B=p,ne=g,l>=0?(x=c,y=h,A=d,P=f,N=_,L=m,V=v,k=M):(x=h,y=c,A=f,P=d,N=m,L=_,V=M,k=v)):E>=T?(R=c,I=d,B=_,ne=v,c>=0?(x=h,y=l,A=f,P=u,N=m,L=p,V=M,k=g):(x=l,y=h,A=u,P=f,N=p,L=m,V=g,k=M)):(R=h,I=f,B=m,ne=M,h>=0?(x=l,y=c,A=u,P=d,N=p,L=_,V=g,k=v):(x=c,y=l,A=d,P=u,N=_,L=p,V=v,k=g)),R===0)return null;let X=x/R,j=y/R,ie=1/R,Ae=A-X*I,ke=P-j*I,Y=N-X*B,xe=L-j*B,Ee=V-X*ne,He=k-j*ne,be=Ee*xe-He*Y,Ge=Ae*He-ke*Ee,Pt=Y*ke-xe*Ae;if(s){if(be<0||Ge<0||Pt<0)return null}else if((be<0||Ge<0||Pt<0)&&(be>0||Ge>0||Pt>0))return null;let We=be+Ge+Pt;if(We===0)return null;let it=ie*(be*I+Ge*B+Pt*ne);return(We>0?it<0:it>0)?null:this.at(it/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xf=new ft,Ts=new Ir,xl=new On,qf=new D,vl=new D,yl=new D,bl=new D,_u=new D,Ml=new D,Yf=new D,Sl=new D,ye=class extends kt{constructor(e=new ut,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ml.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(_u.fromBufferAttribute(u,e),a?Ml.addScaledVector(_u,h):Ml.addScaledVector(_u.sub(t),h))}t.add(Ml)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xl.copy(i.boundingSphere),xl.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(xl.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(xl,qf)===null||Ts.origin.distanceToSquared(qf)>(e.far-e.near)**2))&&(Xf.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(Xf),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,E=M;b<E;b+=3){let T=o.getX(b),x=o.getX(b+1),y=o.getX(b+2);s=wl(this,g,e,i,c,h,u,T,x,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),b=o.getX(m+2);s=wl(this,a,e,i,c,h,u,v,M,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,E=M;b<E;b+=3){let T=b,x=b+1,y=b+2;s=wl(this,g,e,i,c,h,u,T,x,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=m,M=m+1,b=m+2;s=wl(this,a,e,i,c,h,u,v,M,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Bg(n,e,t,i,s,r,a,o){let l;if(e.side===ri?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===hs,o),l===null)return null;Sl.copy(o),Sl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Sl);return c<t.near||c>t.far?null:{distance:c,point:Sl.clone(),object:n}}function wl(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,vl),n.getVertexPosition(l,yl),n.getVertexPosition(c,bl);let h=Bg(n,e,t,i,vl,yl,bl,Yf);if(h){let u=new D;Nn.getBarycoord(Yf,vl,yl,bl,u),s&&(h.uv=Nn.getInterpolatedAttribute(s,o,l,c,u,new ee)),r&&(h.uv1=Nn.getInterpolatedAttribute(r,o,l,c,u,new ee)),a&&(h.normal=Nn.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};Nn.getNormal(vl,yl,bl,d.normal),h.face=d,h.barycoord=u}return h}var Cs=class extends yi{constructor(e=null,t=1,i=1,s,r,a,o,l,c=jt,h=jt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ba=class extends Wt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new ft,Zf=new ft,Tl=[],$f=new pn,zg=new ft,ba=new ye,Ma=new On,ss=class extends ye{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ba(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,zg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),$f.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union($f)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),Ma.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(i),e.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),Zf.multiplyMatrices(i,_r),ba.matrixWorld=Zf,ba.raycast(e,Tl);for(let a=0,o=Tl.length;a<o;a++){let l=Tl[a];l.instanceId=r,l.object=this,t.push(l)}Tl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(s*this.count),s,this.count,Mc,Wi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Es=new On,Hg=new ee(.5,.5),El=new D,rs=class{constructor(e=new Di,t=new Di,i=new Di,s=new Di,r=new Di,a=new Di){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],M=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,g-p,E-v).normalize(),s[1].setComponents(c+a,f+h,g+p,E+v).normalize(),s[2].setComponents(c+o,f+u,g+_,E+M).normalize(),s[3].setComponents(c-o,f-u,g-_,E-M).normalize(),i)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,f-d,g-m,E-b).normalize();else if(s[4].setComponents(c-l,f-d,g-m,E-b).normalize(),t===Hi)s[5].setComponents(c+l,f+d,g+m,E+b).normalize();else if(t===wr)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){Es.center.set(0,0,0);let t=Hg.distanceTo(e.center);return Es.radius=.7071067811865476+t,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(El.x=s.normal.x>0?e.max.x:e.min.x,El.y=s.normal.y>0?e.max.y:e.min.y,El.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(El)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jf=new ft,$l=class n{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new rs),i[s].setFromProjectionMatrix(Jf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Lr=class extends Ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kf=new ft,Eu=new Ir,Al=new On,Rl=new D,bi=class extends kt{constructor(e=new ut,t=new Lr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(s),Al.radius+=r,e.ray.intersectsSphere(Al)===!1)return;Kf.copy(s).invert(),Eu.copy(e.ray).applyMatrix4(Kf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);Rl.fromBufferAttribute(u,m),jf(Rl,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,_=f;p<_;p++)Rl.fromBufferAttribute(u,p),jf(Rl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jf(n,e,t,i,s,r,a){let o=Eu.distanceSqToPoint(n);if(o<t){let l=new D;Eu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var za=class extends yi{constructor(e=[],t=Os,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ps=class extends yi{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kn=class extends yi{constructor(e,t,i=Qi,s,r,a,o=jt,l=jt,c,h=Un,u=1){if(h!==Un&&h!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ha=class extends kn{constructor(e,t=Qi,i=Os,s,r,a=jt,o=jt,l,c=Un){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ga=class extends yi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gn=class n extends ut{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2));function p(_,m,g,v,M,b,E,T,x,y,R){let A=b/x,P=E/y,I=b/2,N=E/2,L=T/2,B=x+1,V=y+1,k=0,ne=0,X=new D;for(let j=0;j<V;j++){let ie=j*P-N;for(let Ae=0;Ae<B;Ae++){let ke=Ae*A-I;X[_]=ke*v,X[m]=ie*M,X[g]=L,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[g]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(Ae/x),u.push(1-j/y),k+=1}}for(let j=0;j<y;j++)for(let ie=0;ie<x;ie++){let Ae=d+ie+B*j,ke=d+ie+B*(j+1),Y=d+(ie+1)+B*(j+1),xe=d+(ie+1)+B*j;l.push(Ae,ke,xe),l.push(ke,Y,xe),ne+=6}o.addGroup(f,ne,R),f+=ne,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ni=class n extends ut{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],m=i/2,g=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(f,2));function v(){let b=new D,E=new D,T=0,x=(t-e)/i;for(let y=0;y<=r;y++){let R=[],A=y/r,P=A*(t-e)+e;for(let I=0;I<=s;I++){let N=I/s,L=N*l+o,B=Math.sin(L),V=Math.cos(L);E.x=P*B,E.y=-A*i+m,E.z=P*V,u.push(E.x,E.y,E.z),b.set(B,x,V).normalize(),d.push(b.x,b.y,b.z),f.push(N,1-A),R.push(p++)}_.push(R)}for(let y=0;y<s;y++)for(let R=0;R<r;R++){let A=_[R][y],P=_[R+1][y],I=_[R+1][y+1],N=_[R][y+1];(e>0||R!==0)&&(h.push(A,P,N),T+=3),(t>0||R!==r-1)&&(h.push(P,I,N),T+=3)}c.addGroup(g,T,0),g+=T}function M(b){let E=p,T=new ee,x=new D,y=0,R=b===!0?e:t,A=b===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let P=p;for(let I=0;I<=s;I++){let L=I/s*l+o,B=Math.cos(L),V=Math.sin(L);x.x=R*V,x.y=m*A,x.z=R*B,u.push(x.x,x.y,x.z),d.push(0,A,0),T.x=B*.5+.5,T.y=V*.5*A+.5,f.push(T.x,T.y),p++}for(let I=0;I<s;I++){let N=E+I,L=P+I;b===!0?h.push(L,L+1,N):h.push(L+1,L,N),y+=3}c.addGroup(g,y,b===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Va=class n extends Ni{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wa=class n extends ut{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new D,b=new D,E=new D;for(let T=0;T<t.length;T+=3)f(t[T+0],M),f(t[T+1],b),f(t[T+2],E),l(M,b,E,v)}function l(v,M,b,E){let T=E+1,x=[];for(let y=0;y<=T;y++){x[y]=[];let R=v.clone().lerp(b,y/T),A=M.clone().lerp(b,y/T),P=T-y;for(let I=0;I<=P;I++)I===0&&y===T?x[y][I]=R:x[y][I]=R.clone().lerp(A,I/P)}for(let y=0;y<T;y++)for(let R=0;R<2*(T-y)-1;R++){let A=Math.floor(R/2);R%2===0?(d(x[y][A+1]),d(x[y+1][A]),d(x[y][A])):(d(x[y][A+1]),d(x[y+1][A+1]),d(x[y+1][A]))}}function c(v){let M=new D;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(v),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function h(){let v=new D;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let b=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;a.push(b,1-E)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let M=a[v+0],b=a[v+2],E=a[v+4],T=Math.max(M,b,E),x=Math.min(M,b,E);T>.9&&x<.1&&(M<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,M){let b=v*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function p(){let v=new D,M=new D,b=new D,E=new D,T=new ee,x=new ee,y=new ee;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),T.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),y.set(a[A+4],a[A+5]),E.copy(v).add(M).add(b).divideScalar(3);let P=m(E);_(T,A+0,v,P),_(x,A+2,M,P),_(y,A+4,b,P)}}function _(v,M,b,E){E<0&&v.x===1&&(a[M]=v.x-1),b.x===0&&b.z===0&&(a[M]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ee:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new ft;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Dr=class extends Fi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jl=class extends Dr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function id(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Qf=new D,ep=new D,xu=new id,vu=new id,yu=new id,Is=class extends Fi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ep.subVectors(s[0],s[1]).add(s[0]),c=ep);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),xu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,m),vu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,m),yu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(xu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),vu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),yu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(xu.calc(l),vu.calc(l),yu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tp(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Gg(n,e){let t=1-n;return t*t*e}function Vg(n,e){return 2*(1-n)*n*e}function Wg(n,e){return n*n*e}function Ea(n,e,t,i){return Gg(n,e)+Vg(n,t)+Wg(n,i)}function Xg(n,e){let t=1-n;return t*t*t*e}function qg(n,e){let t=1-n;return 3*t*t*n*e}function Yg(n,e){return 3*(1-n)*n*n*e}function Zg(n,e){return n*n*n*e}function Aa(n,e,t,i,s){return Xg(n,e)+qg(n,t)+Yg(n,i)+Zg(n,s)}var Xa=class extends Fi{constructor(e=new ee,t=new ee,i=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ee){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Aa(e,s.x,r.x,a.x,o.x),Aa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kl=class extends Fi{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Aa(e,s.x,r.x,a.x,o.x),Aa(e,s.y,r.y,a.y,o.y),Aa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qa=class extends Fi{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jl=class extends Fi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends Fi{constructor(e=new ee,t=new ee,i=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ee){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ea(e,s.x,r.x,a.x),Ea(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends Fi{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ea(e,s.x,r.x,a.x),Ea(e,s.y,r.y,a.y),Ea(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(tp(o,l.x,c.x,h.x,u.x),tp(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this}},Ql=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:Is,CubicBezierCurve:Xa,CubicBezierCurve3:Kl,EllipseCurve:Dr,LineCurve:qa,LineCurve3:jl,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:Za,SplineCurve:$a}),ec=class extends Fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ql[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ql[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ja=class extends ec{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new qa(this.currentPoint.clone(),new ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ya(this.currentPoint.clone(),new ee(e,t),new ee(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Xa(this.currentPoint.clone(),new ee(e,t),new ee(i,s),new ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new $a(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Dr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ji=class extends Ja{constructor(e){super(e),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ja().fromJSON(s))}return this}};function $g(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=jp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=e_(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ka(r,a,t,o,l,c,0),a}function jp(n,e,t,i,s){let r;if(s===u_(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=ip(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=ip(a/i|0,n[a],n[a+1],r);return r&&Nr(r,r.next)&&(Qa(r),r=r.next),r}function Ls(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Nr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Qa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ka(n,e,t,i,s,r,a){if(!n)return;!a&&r&&r_(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Kg(n,i,s,r):Jg(n)){e.push(l.i,n.i,c.i),Qa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=jg(Ls(n),e),Ka(n,e,t,i,s,r,2)):a===2&&Qg(n,e,t,i,s,r):Ka(Ls(n),e,t,i,s,r,1);break}}}function Jg(n){let e=n.prev,t=n,i=n.next;if(Ft(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Sa(s,o,r,l,a,c,p.x,p.y)&&Ft(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Kg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ft(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),m=Math.max(h,u,d),g=Au(f,p,e,t,i),v=Au(_,m,e,t,i),M=n.prevZ,b=n.nextZ;for(;M&&M.z>=g&&b&&b.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Sa(o,h,l,u,c,d,M.x,M.y)&&Ft(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Sa(o,h,l,u,c,d,b.x,b.y)&&Ft(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Sa(o,h,l,u,c,d,M.x,M.y)&&Ft(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=v;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Sa(o,h,l,u,c,d,b.x,b.y)&&Ft(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function jg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Nr(i,s)&&em(i,t,t.next,s)&&ja(i,s)&&ja(s,i)&&(e.push(i.i,t.i,s.i),Qa(t),Qa(t.next),t=n=s),t=t.next}while(t!==n);return Ls(t)}function Qg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&l_(a,o)){let l=tm(a,o);a=Ls(a,a.next),l=Ls(l,l.next),Ka(a,e,t,i,s,r,0),Ka(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function e_(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=jp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(o_(c))}s.sort(t_);for(let r=0;r<s.length;r++)t=i_(s[r],t);return t}function t_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function i_(n,e){let t=n_(n,e);if(!t)return e;let i=tm(t,n);return Ls(i,i.next),Ls(t,t.next)}function n_(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Nr(n,t))return t;do{if(Nr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Qp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);ja(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&s_(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function s_(n,e){return Ft(n.prev,n,e.prev)<0&&Ft(e.next,n,n.next)<0}function r_(n,e,t,i){let s=n;do s.z===0&&(s.z=Au(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,a_(s)}function a_(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Au(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function o_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Qp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Sa(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Qp(n,e,t,i,s,r,a,o)}function l_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!c_(n,e)&&(ja(n,e)&&ja(e,n)&&h_(n,e)&&(Ft(n.prev,n,e.prev)||Ft(n,e.prev,e))||Nr(n,e)&&Ft(n.prev,n,n.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Nr(n,e){return n.x===e.x&&n.y===e.y}function em(n,e,t,i){let s=Pl(Ft(n,e,t)),r=Pl(Ft(n,e,i)),a=Pl(Ft(t,i,n)),o=Pl(Ft(t,i,e));return!!(s!==r&&a!==o||s===0&&Cl(n,t,e)||r===0&&Cl(n,i,e)||a===0&&Cl(t,n,i)||o===0&&Cl(t,e,i))}function Cl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Pl(n){return n>0?1:n<0?-1:0}function c_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&em(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ja(n,e){return Ft(n.prev,n,n.next)<0?Ft(n,e,n.next)>=0&&Ft(n,n.prev,e)>=0:Ft(n,e,n.prev)<0||Ft(n,n.next,e)<0}function h_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function tm(n,e){let t=Ru(n.i,n.x,n.y),i=Ru(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ip(n,e,t,i){let s=Ru(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ru(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u_(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Cu=class{static triangulate(e,t,i=2){return $g(e,t,i)}},hn=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];np(e),sp(i,e);let a=e.length;t.forEach(np);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,sp(i,t[l]);let o=Cu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function np(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function sp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ds=class n extends ut{constructor(e=new ji([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Be(s,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:d_,M,b=!1,E,T,x,y;if(g){M=g.getSpacedPoints(h),b=!0,d=!1;let te=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,te),T=new D,x=new D,y=new D}d||(m=0,f=0,p=0,_=0);let R=o.extractPoints(c),A=R.shape,P=R.holes;if(!hn.isClockWise(A)){A=A.reverse();for(let te=0,ue=P.length;te<ue;te++){let le=P[te];hn.isClockWise(le)&&(P[te]=le.reverse())}}function N(te){let le=10000000000000001e-36,Re=te[0];for(let ve=1;ve<=te.length;ve++){let Ke=ve%te.length,Fe=te[Ke],ot=Fe.x-Re.x,lt=Fe.y-Re.y,gt=ot*ot+lt*lt,O=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Re.x),Math.abs(Re.y)),Ht=le*O*O;if(gt<=Ht){te.splice(Ke,1),ve--;continue}Re=Fe}}N(A),P.forEach(N);let L=P.length,B=A;for(let te=0;te<L;te++){let ue=P[te];A=A.concat(ue)}function V(te,ue,le){return ue||qe("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ue,le)}let k=A.length;function ne(te,ue,le){let Re,ve,Ke,Fe=te.x-ue.x,ot=te.y-ue.y,lt=le.x-te.x,gt=le.y-te.y,O=Fe*Fe+ot*ot,Ht=Fe*gt-ot*lt;if(Math.abs(Ht)>Number.EPSILON){let nt=Math.sqrt(O),Tt=Math.sqrt(lt*lt+gt*gt),me=ue.x-ot/nt,Ot=ue.y+Fe/nt,Ve=le.x-gt/Tt,Ye=le.y+lt/Tt,C=((Ve-me)*gt-(Ye-Ot)*lt)/(Fe*gt-ot*lt);Re=me+Fe*C-te.x,ve=Ot+ot*C-te.y;let S=Re*Re+ve*ve;if(S<=2)return new ee(Re,ve);Ke=Math.sqrt(S/2)}else{let nt=!1;Fe>Number.EPSILON?lt>Number.EPSILON&&(nt=!0):Fe<-Number.EPSILON?lt<-Number.EPSILON&&(nt=!0):Math.sign(ot)===Math.sign(gt)&&(nt=!0),nt?(Re=-ot,ve=Fe,Ke=Math.sqrt(O)):(Re=Fe,ve=ot,Ke=Math.sqrt(O/2))}return new ee(Re/Ke,ve/Ke)}let X=[];for(let te=0,ue=B.length,le=ue-1,Re=te+1;te<ue;te++,le++,Re++)le===ue&&(le=0),Re===ue&&(Re=0),X[te]=ne(B[te],B[le],B[Re]);let j=[],ie,Ae=X.concat();for(let te=0,ue=L;te<ue;te++){let le=P[te];ie=[];for(let Re=0,ve=le.length,Ke=ve-1,Fe=Re+1;Re<ve;Re++,Ke++,Fe++)Ke===ve&&(Ke=0),Fe===ve&&(Fe=0),ie[Re]=ne(le[Re],le[Ke],le[Fe]);j.push(ie),Ae=Ae.concat(ie)}let ke;if(m===0)ke=hn.triangulateShape(B,P);else{let te=[],ue=[];for(let le=0;le<m;le++){let Re=le/m,ve=f*Math.cos(Re*Math.PI/2),Ke=p*Math.sin(Re*Math.PI/2)+_;for(let Fe=0,ot=B.length;Fe<ot;Fe++){let lt=V(B[Fe],X[Fe],Ke);Ge(lt.x,lt.y,-ve),Re===0&&te.push(lt)}for(let Fe=0,ot=L;Fe<ot;Fe++){let lt=P[Fe];ie=j[Fe];let gt=[];for(let O=0,Ht=lt.length;O<Ht;O++){let nt=V(lt[O],ie[O],Ke);Ge(nt.x,nt.y,-ve),Re===0&&gt.push(nt)}Re===0&&ue.push(gt)}}ke=hn.triangulateShape(te,ue)}let Y=ke.length,xe=p+_;for(let te=0;te<k;te++){let ue=d?V(A[te],Ae[te],xe):A[te];b?(x.copy(E.normals[0]).multiplyScalar(ue.x),T.copy(E.binormals[0]).multiplyScalar(ue.y),y.copy(M[0]).add(x).add(T),Ge(y.x,y.y,y.z)):Ge(ue.x,ue.y,0)}for(let te=1;te<=h;te++)for(let ue=0;ue<k;ue++){let le=d?V(A[ue],Ae[ue],xe):A[ue];b?(x.copy(E.normals[te]).multiplyScalar(le.x),T.copy(E.binormals[te]).multiplyScalar(le.y),y.copy(M[te]).add(x).add(T),Ge(y.x,y.y,y.z)):Ge(le.x,le.y,u/h*te)}for(let te=m-1;te>=0;te--){let ue=te/m,le=f*Math.cos(ue*Math.PI/2),Re=p*Math.sin(ue*Math.PI/2)+_;for(let ve=0,Ke=B.length;ve<Ke;ve++){let Fe=V(B[ve],X[ve],Re);Ge(Fe.x,Fe.y,u+le)}for(let ve=0,Ke=P.length;ve<Ke;ve++){let Fe=P[ve];ie=j[ve];for(let ot=0,lt=Fe.length;ot<lt;ot++){let gt=V(Fe[ot],ie[ot],Re);b?Ge(gt.x,gt.y+M[h-1].y,M[h-1].x+le):Ge(gt.x,gt.y,u+le)}}}Ee(),He();function Ee(){let te=s.length/3;if(d){let ue=0,le=k*ue;for(let Re=0;Re<Y;Re++){let ve=ke[Re];Pt(ve[2]+le,ve[1]+le,ve[0]+le)}ue=h+m*2,le=k*ue;for(let Re=0;Re<Y;Re++){let ve=ke[Re];Pt(ve[0]+le,ve[1]+le,ve[2]+le)}}else{for(let ue=0;ue<Y;ue++){let le=ke[ue];Pt(le[2],le[1],le[0])}for(let ue=0;ue<Y;ue++){let le=ke[ue];Pt(le[0]+k*h,le[1]+k*h,le[2]+k*h)}}i.addGroup(te,s.length/3-te,0)}function He(){let te=s.length/3,ue=0;be(B,ue),ue+=B.length;for(let le=0,Re=P.length;le<Re;le++){let ve=P[le];be(ve,ue),ue+=ve.length}i.addGroup(te,s.length/3-te,1)}function be(te,ue){let le=te.length;for(;--le>=0;){let Re=le,ve=le-1;ve<0&&(ve=te.length-1);for(let Ke=0,Fe=h+m*2;Ke<Fe;Ke++){let ot=k*Ke,lt=k*(Ke+1),gt=ue+Re+ot,O=ue+ve+ot,Ht=ue+ve+lt,nt=ue+Re+lt;We(gt,O,Ht,nt)}}}function Ge(te,ue,le){l.push(te),l.push(ue),l.push(le)}function Pt(te,ue,le){it(te),it(ue),it(le);let Re=s.length/3,ve=v.generateTopUV(i,s,Re-3,Re-2,Re-1);at(ve[0]),at(ve[1]),at(ve[2])}function We(te,ue,le,Re){it(te),it(ue),it(Re),it(ue),it(le),it(Re);let ve=s.length/3,Ke=v.generateSideWallUV(i,s,ve-6,ve-3,ve-2,ve-1);at(Ke[0]),at(Ke[1]),at(Ke[3]),at(Ke[1]),at(Ke[2]),at(Ke[3])}function it(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function at(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return f_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ql[s.type]().fromJSON(s)),new n(i,e.options)}},d_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ee(r,a),new ee(o,l),new ee(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ee(a,1-l),new ee(c,1-u),new ee(d,1-p),new ee(_,1-g)]:[new ee(o,1-l),new ee(h,1-u),new ee(f,1-p),new ee(m,1-g)]}};function f_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var eo=class n extends Wa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},to=class n extends ut{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new D,d=new ee,f=new D,p=new D,_=new D,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let v=0;v<=t;v++){let M=i+v*h*s,b=Math.sin(M),E=Math.cos(M);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*b,u.y=e[T].y,u.z=e[T].x*E,a.push(u.x,u.y,u.z),d.x=v/t,d.y=T/(e.length-1),o.push(d.x,d.y);let x=l[3*T+0]*b,y=l[3*T+1],R=l[3*T+0]*E;c.push(x,y,R)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){let b=M+v*e.length,E=b,T=b+e.length,x=b+e.length+1,y=b+1;r.push(E,T,y),r.push(x,y,T)}this.setIndex(r),this.setAttribute("position",new Be(a,3)),this.setAttribute("uv",new Be(o,2)),this.setAttribute("normal",new Be(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},as=class n extends Wa{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Mi=class n extends ut{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let M=0;M<c;M++){let b=M*u-r;p.push(b,-v,0),_.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,b=v+c*(g+1),E=v+1+c*(g+1),T=v+1+c*g;f.push(M,b,T),f.push(b,E,T)}this.setIndex(f),this.setAttribute("position",new Be(p,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var io=class n extends ut{constructor(e=new ji([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(r,3)),this.setAttribute("uv",new Be(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;hn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];hn.isClockWise(v)===!0&&(p[m]=v.reverse())}let _=hn.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=_.length;m<g;m++){let v=_[m],M=v[0]+u,b=v[1]+u,E=v[2]+u;i.push(M,b,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return p_(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function p_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Gi=class n extends ut{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],p=[],_=[],m=[];for(let g=0;g<=i;g++){let v=[],M=g/i,b=a+M*o,E=e*Math.cos(b),T=Math.sqrt(e*e-E*E),x=0;g===0&&a===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let R=y/t,A=s+R*r;u.x=-T*Math.cos(A),u.y=E,u.z=T*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(R+x,1-M),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let M=h[g][v+1],b=h[g][v],E=h[g+1][v],T=h[g+1][v+1];(g!==0||a>0)&&f.push(M,b,T),(g!==i-1||l<Math.PI)&&f.push(b,E,T)}this.setIndex(f),this.setAttribute("position",new Be(p,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ti=class n extends ut{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new D,f=new D,p=new D;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,b=(s+1)*_+m;l.push(g,v,b),l.push(v,M,b)}this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Fr=class n extends ut{constructor(e=new Za(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new ee,h=new D,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(f,2));function _(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),v(),g()}function m(M){h=e.getPointAt(M/t,h);let b=a.normals[M],E=a.binormals[M];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,y=Math.sin(x),R=-Math.cos(x);l.x=R*b.x+y*E.x,l.y=R*b.y+y*E.y,l.z=R*b.z+y*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let b=1;b<=s;b++){let E=(s+1)*(M-1)+(b-1),T=(s+1)*M+(b-1),x=(s+1)*M+b,y=(s+1)*(M-1)+b;p.push(E,T,y),p.push(T,x,y)}}function v(){for(let M=0;M<=t;M++)for(let b=0;b<=s;b++)c.x=M/t,c.y=b/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ql[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(rp(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(rp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function fi(n){let e={};for(let t=0;t<n.length;t++){let i=Bs(n[t]);for(let s in i)e[s]=i[s]}return e}function rp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function m_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function nd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var tn={clone:Bs,merge:fi},g_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,__=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g_,this.fragmentShader=__,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=m_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[i].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new At().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ft().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ur=class extends dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bt=class extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vi=class extends Bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return As('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){As('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var no=class extends Ki{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=mc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tc=class extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ic=class extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Il(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var os=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nc=class extends os{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Su,endingEnd:Su}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wu:r=e,o=2*t-i;break;case Tu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case wu:a=e,l=2*i-t;break;case Tu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*_+.5*p,b=f*m-f*_;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+M*a[l+E]+b*a[u+E];return r}},sc=class extends os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},rc=class extends os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ac=class extends os{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=f*d+p*2,v=u[g],M=u[g+1],b=e*d+p*2,E=h[b],T=h[b+1],x=v_(i,t,v,E,s);r[p]=im(x,_,M,T,m)}return r}};function im(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function x_(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function v_(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=im(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=x_(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ui=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xr(t,this.TimeBufferType),this.values=xr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xr(e.times,Array),values:xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Il(e.settings)&&(i.settings={inTangents:xr(e.settings.inTangents,Array),outTangents:xr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ac(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ra:t=this.InterpolantFactoryMethodDiscrete;break;case Wl:t=this.InterpolantFactoryMethodLinear;break;case Nl:t=this.InterpolantFactoryMethodSmooth;break;case Mu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return Wl;case this.InterpolantFactoryMethodSmooth:return Nl;case this.InterpolantFactoryMethodBezier:return Mu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Il(this.settings)&&(ap(this.settings.inTangents,e),ap(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Il(this.settings)&&(op(this.settings.inTangents,e),op(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&og(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Nl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Il(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ap(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function op(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Wl;var ls=class extends Ui{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Ra;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}};oc.prototype.ValueTypeName="color";var lc=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}};lc.prototype.ValueTypeName="number";var cc=class extends os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},so=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Ui{constructor(e,t,i){super(e,t,i)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Ra;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}};hc.prototype.ValueTypeName="vector";var uc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nm=new uc,dc=class{constructor(e){this.manager=e!==void 0?e:nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ro=class extends Or{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bu=new ft,lp=new D,cp=new D,ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lp.setFromMatrixPosition(e.matrixWorld),t.position.copy(lp),cp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(bu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===wr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ll=new D,Dl=new dn,ln=new D,oo=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ll,Dl,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Dl,ln.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ll,Dl,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Dl,ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new D,hp=new ee,up=new ee,di=class extends oo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,hp,up),t.subVectors(up,hp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Pu=class extends ao{constructor(){super(new di(90,1,.5,500)),this.isPointLightShadow=!0}},Bn=class extends Or{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Pu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ns=class extends oo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Iu=class extends ao{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Iu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vr=-90,yr=1,Br=class extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new di(vr,yr,e,t);s.layers=this.layers,this.add(s);let r=new di(vr,yr,e,t);r.layers=this.layers,this.add(r);let a=new di(vr,yr,e,t);a.layers=this.layers,this.add(a);let o=new di(vr,yr,e,t);o.layers=this.layers,this.add(o);let l=new di(vr,yr,e,t);l.layers=this.layers,this.add(l);let c=new di(vr,yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},fc=class extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=y_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function y_(){this._document.hidden===!1&&this.reset()}var sd="\\[\\]\\.:\\/",b_=new RegExp("["+sd+"]","g"),rd="[^"+sd+"]",M_="[^"+sd.replace("\\.","")+"]",S_=/((?:WC+[\/:])*)/.source.replace("WC",rd),w_=/(WCOD+)?/.source.replace("WCOD",M_),T_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rd),E_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rd),A_=new RegExp("^"+S_+w_+T_+E_+"$"),R_=["material","materials","bones","map"],Lu=class{constructor(e,t,i){let s=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b_,"")}static parseTrackName(e){let t=A_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);R_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Lu;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aw=new Float32Array(1);var dp=new ft,co=class{constructor(e,t,i=0,s=1/0){this.ray=new Ir(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return dp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dp),this}intersectObject(e,t=!0,i=[]){return Du(e,this,i,t),i.sort(fp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Du(e[s],this,i,t);return i.sort(fp),i}};function fp(n,e){return n.distance-e.distance}function Du(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Du(r[a],e,t,!0)}}var ud=class ud{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};ud.prototype.isMatrix2=!0;var Nu=ud;function ad(n,e,t,i){let s=C_(i);switch(t){case Xu:return n*e;case Mc:return n*e/s.components*s.byteLength;case Sc:return n*e/s.components*s.byteLength;case ds:return n*e*2/s.components*s.byteLength;case wc:return n*e*2/s.components*s.byteLength;case qu:return n*e*3/s.components*s.byteLength;case en:return n*e*4/s.components*s.byteLength;case Tc:return n*e*4/s.components*s.byteLength;case vo:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bo:case Mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ac:case Cc:return Math.max(n,16)*Math.max(e,8)/4;case Ec:case Rc:return Math.max(n,8)*Math.max(e,8)/2;case Pc:case Ic:case Dc:case Nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lc:case So:case Fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case $c:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Jc:case Kc:case jc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Qc:case eh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wo:case th:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function C_(n){switch(n){case Ei:case Hu:return{byteLength:1,components:1};case Gr:case Gu:case Xt:return{byteLength:2,components:1};case yc:case bc:return{byteLength:2,components:4};case Qi:case vc:case Wi:return{byteLength:4,components:1};case Vu:case Wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Tm(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function I_(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var L_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D_=`#ifdef USE_ALPHAHASH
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
#endif`,N_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k_=`#ifdef USE_AOMAP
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
#endif`,B_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z_=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,H_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X_=`#ifdef USE_IRIDESCENCE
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
#endif`,q_=`#ifdef USE_BUMPMAP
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
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,j_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Q_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,tx=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,ix=`vec3 transformedNormal = objectNormal;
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
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",lx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_x=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xx=`#ifdef USE_GRADIENTMAP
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
}`,vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mx=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Sx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,Cx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,Px=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hx=`#if defined( USE_POINTS_UV )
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
#endif`,Gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`#ifdef USE_MORPHTARGETS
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
#endif`,Zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Jx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ev=`#ifdef USE_NORMALMAP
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
#endif`,tv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,av=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ov=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,pv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,mv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,gv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,_v=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,bv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tv=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ev=`#ifdef USE_TRANSMISSION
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lv=`uniform sampler2D t2D;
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`#include <common>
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
}`,kv=`#if DEPTH_PACKING == 3200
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
}`,Bv=`#define DISTANCE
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
}`,zv=`#define DISTANCE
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
void main() {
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`uniform float scale;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,qv=`uniform vec3 diffuse;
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
}`,Yv=`#define LAMBERT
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
}`,Zv=`#define LAMBERT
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
#include <envmap_physical_pars_fragment>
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
}`,$v=`#define MATCAP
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
}`,Jv=`#define MATCAP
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
}`,Kv=`#define NORMAL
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
}`,jv=`#define NORMAL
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
}`,Qv=`#define PHONG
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
}`,ey=`#define PHONG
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
#include <envmap_physical_pars_fragment>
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
}`,ty=`#define STANDARD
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
}`,iy=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,ny=`#define TOON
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
}`,sy=`#define TOON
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
}`,ry=`uniform float size;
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
}`,ay=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ly=`uniform vec3 color;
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
	#include <premultiplied_alpha_fragment>
}`,cy=`uniform float rotation;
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
}`,hy=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:L_,alphahash_pars_fragment:D_,alphamap_fragment:N_,alphamap_pars_fragment:F_,alphatest_fragment:U_,alphatest_pars_fragment:O_,aomap_fragment:k_,aomap_pars_fragment:B_,batching_pars_vertex:z_,batching_vertex:H_,begin_vertex:G_,beginnormal_vertex:V_,bsdfs:W_,iridescence_fragment:X_,bumpmap_pars_fragment:q_,clipping_planes_fragment:Y_,clipping_planes_pars_fragment:Z_,clipping_planes_pars_vertex:$_,clipping_planes_vertex:J_,color_fragment:K_,color_pars_fragment:j_,color_pars_vertex:Q_,color_vertex:ex,common:tx,defaultnormal_vertex:ix,displacementmap_pars_vertex:nx,displacementmap_vertex:sx,emissivemap_fragment:rx,emissivemap_pars_fragment:ax,colorspace_fragment:ox,colorspace_pars_fragment:lx,envmap_fragment:cx,envmap_common_pars_fragment:hx,envmap_pars_fragment:ux,envmap_pars_vertex:dx,envmap_physical_pars_fragment:Sx,envmap_vertex:fx,fog_vertex:px,fog_pars_vertex:mx,fog_fragment:gx,fog_pars_fragment:_x,gradientmap_pars_fragment:xx,lightmap_pars_fragment:vx,lights_lambert_fragment:yx,lights_lambert_pars_fragment:bx,lights_pars_begin:Mx,lights_toon_fragment:wx,lights_toon_pars_fragment:Tx,lights_phong_fragment:Ex,lights_phong_pars_fragment:Ax,lights_physical_fragment:Rx,lights_physical_pars_fragment:Cx,lights_fragment_begin:Px,lights_fragment_maps:Ix,lights_fragment_end:Lx,lightprobes_pars_fragment:Dx,logdepthbuf_fragment:Nx,logdepthbuf_pars_fragment:Fx,logdepthbuf_pars_vertex:Ux,logdepthbuf_vertex:Ox,map_fragment:kx,map_pars_fragment:Bx,map_particle_fragment:zx,map_particle_pars_fragment:Hx,metalnessmap_fragment:Gx,metalnessmap_pars_fragment:Vx,morphinstance_vertex:Wx,morphcolor_vertex:Xx,morphnormal_vertex:qx,morphtarget_pars_vertex:Yx,morphtarget_vertex:Zx,normal_fragment_begin:$x,normal_fragment_maps:Jx,normal_pars_fragment:Kx,normal_pars_vertex:jx,normal_vertex:Qx,normalmap_pars_fragment:ev,clearcoat_normal_fragment_begin:tv,clearcoat_normal_fragment_maps:iv,clearcoat_pars_fragment:nv,iridescence_pars_fragment:sv,opaque_fragment:rv,packing:av,premultiplied_alpha_fragment:ov,project_vertex:lv,dithering_fragment:cv,dithering_pars_fragment:hv,roughnessmap_fragment:uv,roughnessmap_pars_fragment:dv,shadowmap_pars_fragment:fv,shadowmap_pars_vertex:pv,shadowmap_vertex:mv,shadowmask_pars_fragment:gv,skinbase_vertex:_v,skinning_pars_vertex:xv,skinning_vertex:vv,skinnormal_vertex:yv,specularmap_fragment:bv,specularmap_pars_fragment:Mv,tonemapping_fragment:Sv,tonemapping_pars_fragment:wv,transmission_fragment:Tv,transmission_pars_fragment:Ev,uv_pars_fragment:Av,uv_pars_vertex:Rv,uv_vertex:Cv,worldpos_vertex:Pv,background_vert:Iv,background_frag:Lv,backgroundCube_vert:Dv,backgroundCube_frag:Nv,cube_vert:Fv,cube_frag:Uv,depth_vert:Ov,depth_frag:kv,distance_vert:Bv,distance_frag:zv,equirect_vert:Hv,equirect_frag:Gv,linedashed_vert:Vv,linedashed_frag:Wv,meshbasic_vert:Xv,meshbasic_frag:qv,meshlambert_vert:Yv,meshlambert_frag:Zv,meshmatcap_vert:$v,meshmatcap_frag:Jv,meshnormal_vert:Kv,meshnormal_frag:jv,meshphong_vert:Qv,meshphong_frag:ey,meshphysical_vert:ty,meshphysical_frag:iy,meshtoon_vert:ny,meshtoon_frag:sy,points_vert:ry,points_frag:ay,shadow_vert:oy,shadow_frag:ly,sprite_vert:cy,sprite_frag:hy},Se={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},vn={basic:{uniforms:fi([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:fi([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:fi([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:fi([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:fi([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Pe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:fi([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:fi([Se.points,Se.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:fi([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:fi([Se.common,Se.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:fi([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:fi([Se.sprite,Se.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:fi([Se.common,Se.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:fi([Se.lights,Se.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};vn.physical={uniforms:fi([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var nh={r:0,b:0,g:0},uy=new ft,Em=new Ze;Em.set(-1,0,0,0,1,0,0,0,1);function dy(n,e,t,i,s,r){let a=new Pe(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let b=v.backgroundBlurriness>0;M=e.get(M,b)}return M}function p(v){let M=!1,b=f(v);b===null?m(a,o):b&&b.isColor&&(m(b,1),M=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,M){let b=f(M);b&&b.isCubeTexture?(c===void 0&&(c=new ye(new gn(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:Bs(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(uy.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Em),c.material.toneMapped=st.getTransfer(b.colorSpace)!==_t,(h!==b||u!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ye(new Mi(2,2),new dt({name:"BackgroundMaterial",uniforms:Bs(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=st.getTransfer(b.colorSpace)!==_t,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(nh,nd(n)),t.buffers.color.setClear(nh.r,nh.g,nh.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:_,dispose:g}}function fy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(P,I,N,L,B){let V=!1,k=u(P,L,N,I);r!==k&&(r=k,c(r.object)),V=f(P,L,N,B),V&&p(P,L,N,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,b(P,I,N,L),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function u(P,I,N,L){let B=L.wireframe===!0,V=i[I.id];V===void 0&&(V={},i[I.id]=V);let k=P.isInstancedMesh===!0?P.id:0,ne=V[k];ne===void 0&&(ne={},V[k]=ne);let X=ne[N.id];X===void 0&&(X={},ne[N.id]=X);let j=X[B];return j===void 0&&(j=d(l()),X[B]=j),j}function d(P){let I=[],N=[],L=[];for(let B=0;B<t;B++)I[B]=0,N[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,I,N,L){let B=r.attributes,V=I.attributes,k=0,ne=N.getAttributes();for(let X in ne)if(ne[X].location>=0){let ie=B[X],Ae=V[X];if(Ae===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Ae=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Ae=P.instanceColor)),ie===void 0||ie.attribute!==Ae||Ae&&ie.data!==Ae.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function p(P,I,N,L){let B={},V=I.attributes,k=0,ne=N.getAttributes();for(let X in ne)if(ne[X].location>=0){let ie=V[X];ie===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor));let Ae={};Ae.attribute=ie,ie&&ie.data&&(Ae.data=ie.data),B[X]=Ae,k++}r.attributes=B,r.attributesNum=k,r.index=L}function _(){let P=r.newAttributes;for(let I=0,N=P.length;I<N;I++)P[I]=0}function m(P){g(P,0)}function g(P,I){let N=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;N[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),B[P]!==I&&(n.vertexAttribDivisor(P,I),B[P]=I)}function v(){let P=r.newAttributes,I=r.enabledAttributes;for(let N=0,L=I.length;N<L;N++)I[N]!==P[N]&&(n.disableVertexAttribArray(N),I[N]=0)}function M(P,I,N,L,B,V,k){k===!0?n.vertexAttribIPointer(P,I,N,B,V):n.vertexAttribPointer(P,I,N,L,B,V)}function b(P,I,N,L){_();let B=L.attributes,V=N.getAttributes(),k=I.defaultAttributeValues;for(let ne in V){let X=V[ne];if(X.location>=0){let j=B[ne];if(j===void 0&&(ne==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),ne==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let ie=j.normalized,Ae=j.itemSize,ke=e.get(j);if(ke===void 0)continue;let Y=ke.buffer,xe=ke.type,Ee=ke.bytesPerElement,He=xe===n.INT||xe===n.UNSIGNED_INT||j.gpuType===vc;if(j.isInterleavedBufferAttribute){let be=j.data,Ge=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Pt=j.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let We=0;We<X.locationSize;We++)g(X.location+We,be.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let We=0;We<X.locationSize;We++)m(X.location+We);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let We=0;We<X.locationSize;We++)M(X.location+We,Ae/X.locationSize,xe,ie,Ge*Ee,(Pt+Ae/X.locationSize*We)*Ee,He)}else{if(j.isInstancedBufferAttribute){for(let be=0;be<X.locationSize;be++)g(X.location+be,j.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let be=0;be<X.locationSize;be++)m(X.location+be);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let be=0;be<X.locationSize;be++)M(X.location+be,Ae/X.locationSize,xe,ie,Ae*Ee,Ae/X.locationSize*be*Ee,He)}}else if(k!==void 0){let ie=k[ne];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(X.location,ie);break;case 3:n.vertexAttrib3fv(X.location,ie);break;case 4:n.vertexAttrib4fv(X.location,ie);break;default:n.vertexAttrib1fv(X.location,ie)}}}}v()}function E(){R();for(let P in i){let I=i[P];for(let N in I){let L=I[N];for(let B in L){let V=L[B];for(let k in V)h(V[k].object),delete V[k];delete L[B]}}delete i[P]}}function T(P){if(i[P.id]===void 0)return;let I=i[P.id];for(let N in I){let L=I[N];for(let B in L){let V=L[B];for(let k in V)h(V[k].object),delete V[k];delete L[B]}}delete i[P.id]}function x(P){for(let I in i){let N=i[I];for(let L in N){let B=N[L];if(B[P.id]===void 0)continue;let V=B[P.id];for(let k in V)h(V[k].object),delete V[k];delete B[P.id]}}}function y(P){for(let I in i){let N=i[I],L=P.isInstancedMesh===!0?P.id:0,B=N[L];if(B!==void 0){for(let V in B){let k=B[V];for(let ne in k)h(k[ne].object),delete k[ne];delete B[V]}delete N[L],Object.keys(N).length===0&&delete i[I]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function py(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function my(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==en&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===Xt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ei&&x!==Wi&&!y&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:b,maxSamples:E,samples:T}}function gy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Di,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,M=v*4,b=g.clippingState||null;l.value=b,b=h(p,d,M,f);for(let E=0;E!==M;++E)b[E]=t[E];g.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,b=f;M!==_;++M,b+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Ro=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new za(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new dt({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:zn});r.uniforms.tEquirect.value=t;let a=new ye(s,r),o=t.minFilter;return t.minFilter===Hn&&(t.minFilter=si),new Br(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},sm=256,_y=3,xy=20,Am=256,Rm=16,vy=3,yy=new D,by=new Pe,Wr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Br(1,10,null),this._boxMesh=new ye(new gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=yy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(by));let m=new Br(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=om(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sm,Qu(e))}_fromTexture(e,t){e.mapping===Os||e.mapping===Hr?this._setSize(e.image.length===0?sm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=rm(e,!1,!1),i=Math.log2(e)-_y;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Os||e.mapping===Hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=om()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=am()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=My(),this._integrationMaterial=Sy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Rm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-vy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Am*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function rm(n,e,t){return new Ro(n,{minFilter:Hn,generateMipmaps:e,type:Xt,colorSpace:Ca,depthBuffer:t})}function Co(n,e,t){return new dt({name:n,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:ri,blending:zn,depthTest:!1,depthWrite:!1})}function My(){return Co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Am}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Sy(){return Co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wy(){return Co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function am(){return Co("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function om(){return Co("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ty(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===gc||f===_c)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Ro(p.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===gc||f===_c,_=f===Os||f===Hr;if(p||_){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Wr(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Wr(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===gc?d.mapping=Os:f===_c&&(d.mapping=Hr),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Ey(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&As("WebGLRenderer: "+i+" extension not supported."),s}}}function Ay(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?Ua:Fa,b=new M(Math.ceil(v/3)*6,1),E=b.array;if(_!==null){let x=_.array;g=_.version;for(let y=0,R=0;y<v;y+=3){let A=x[y+0],P=x[y+1],I=x[y+2];E[R++]=A,E[R++]=P,E[R++]=P,E[R++]=I,E[R++]=I,E[R++]=A}}else{g=m.version;for(let x=0,y=0;x<v;x+=3){let R=x+0,A=x+1,P=x+2;E[y++]=R,E[y++]=A,E[y++]=A,E[y++]=P,E[y++]=P,E[y++]=R}}b.version=g;let T=r.get(p);T&&e.remove(T),r.set(p,b)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Ry(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Cy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Py(n,e,t){let i=new WeakMap,s=new At;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let R=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let b=o.attributes.position.count*M,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*E*4*u),x=new Da(T,b,E,u);x.type=Wi,x.needsUpdate=!0;let y=M*4;for(let A=0;A<u;A++){let P=m[A],I=g[A],N=v[A],L=b*E*4*A;for(let B=0;B<P.count;B++){let V=B*y;f===!0&&(s.fromBufferAttribute(P,B),T[L+V+0]=s.x,T[L+V+1]=s.y,T[L+V+2]=s.z,T[L+V+3]=0),p===!0&&(s.fromBufferAttribute(I,B),T[L+V+4]=s.x,T[L+V+5]=s.y,T[L+V+6]=s.z,T[L+V+7]=0),_===!0&&(s.fromBufferAttribute(N,B),T[L+V+8]=s.x,T[L+V+9]=s.y,T[L+V+10]=s.z,T[L+V+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ee(b,E)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Iy(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Ly={[uo]:"LINEAR_TONE_MAPPING",[fo]:"REINHARD_TONE_MAPPING",[po]:"CINEON_TONE_MAPPING",[Us]:"ACES_FILMIC_TONE_MAPPING",[go]:"AGX_TONE_MAPPING",[_o]:"NEUTRAL_TONE_MAPPING",[mo]:"CUSTOM_TONE_MAPPING"};function Dy(n,e,t,i,s,r){let a=new zt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ut;h.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Be([0,2,0,0,2,0],2));let u=new Ur({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ye(h,u),f=new Ns(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,M=[],b=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let x=0;x<M.length;x++){let y=M[x];y.setSize&&y.setSize(E,T)}},this.setEffects=function(E){M=E,b=M.length>0&&M[0].isRenderPass===!0;let T=a.width,x=a.height;M.length>0&&o===null&&(o=new zt(T,x,{type:Xt,depthBuffer:!1,stencilBuffer:!1}),l=new zt(T,x,{type:Xt,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&M.some(R=>R.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new kn(T,x),r===!0&&(c.format=Gn,c.type=ks)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let R=0;R<M.length;R++){let A=M[R];A.setSize&&A.setSize(T,x),y&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,T){if(m||E.toneMapping===_n&&M.length===0)return!1;if(v=T,T!==null){let x=T.width,y=T.height;(a.width!==x||a.height!==y)&&this.setSize(x,y)}return b===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=_n,!0},this.hasRenderPass=function(){return b},this.end=function(E,T){E.toneMapping=g,m=!0;let x=a,y=o;for(let R=0;R<M.length;R++){let A=M[R];A.enabled!==!1&&(A.render(E,y,x,T),A.needsSwap!==!1&&(x=y,y=y===o?l:o))}if(p!==E.outputColorSpace||_!==E.toneMapping){p=E.outputColorSpace,_=E.toneMapping,u.defines={},st.getTransfer(p)===_t&&(u.defines.SRGB_TRANSFER="");let R=Ly[_];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(v),E.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Cm=new yi,Pm=new kn(1,1),Im=new Ha(1),Lm=new Da,Dm=new Yl,Nm=new za,lm=[],cm=[],hm=new Float32Array(16),um=new Float32Array(9),dm=new Float32Array(4);function Xr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=lm[s];if(r===void 0&&(r=new Float32Array(s),lm[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ah(n,e){let t=cm[e];t===void 0&&(t=new Int32Array(e),cm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ny(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function Uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function ky(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;dm.set(i),n.uniformMatrix2fv(this.addr,!1,dm),Yt(t,i)}}function By(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;um.set(i),n.uniformMatrix3fv(this.addr,!1,um),Yt(t,i)}}function zy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;hm.set(i),n.uniformMatrix4fv(this.addr,!1,hm),Yt(t,i)}}function Hy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function Xy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function Yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function oh(n){return n.version===0&&(n.compareFunction=$u,n.needsUpdate=!0),n}function $y(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=oh(Pm):r=Cm,t.setTexture2D(e||r,s)}function Jy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Dm,s)}function Ky(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=oh(Im):r=Nm,t.setTextureCube(e||r,s)}function jy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Lm,s)}function Qy(n){switch(n){case 5126:return Ny;case 35664:return Fy;case 35665:return Uy;case 35666:return Oy;case 35674:return ky;case 35675:return By;case 35676:return zy;case 5124:case 35670:return Hy;case 35667:case 35671:return Gy;case 35668:case 35672:return Vy;case 35669:case 35673:return Wy;case 5125:return Xy;case 36294:return qy;case 36295:return Yy;case 36296:return Zy;case 35678:case 36198:case 36298:case 36306:case 35682:return $y;case 35679:case 36299:case 36307:return Jy;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return jy}}function eb(n,e){n.uniform1fv(this.addr,e)}function tb(n,e){let t=Xr(e,this.size,2);n.uniform2fv(this.addr,t)}function ib(n,e){let t=Xr(e,this.size,3);n.uniform3fv(this.addr,t)}function nb(n,e){let t=Xr(e,this.size,4);n.uniform4fv(this.addr,t)}function sb(n,e){let t=Xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rb(n,e){let t=Xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ab(n,e){let t=Xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ob(n,e){n.uniform1iv(this.addr,e)}function lb(n,e){n.uniform2iv(this.addr,e)}function cb(n,e){n.uniform3iv(this.addr,e)}function hb(n,e){n.uniform4iv(this.addr,e)}function ub(n,e){n.uniform1uiv(this.addr,e)}function db(n,e){n.uniform2uiv(this.addr,e)}function fb(n,e){n.uniform3uiv(this.addr,e)}function pb(n,e){n.uniform4uiv(this.addr,e)}function mb(n,e,t){let i=this.cache,s=e.length,r=ah(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=oh(Pm):a=Cm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function gb(n,e,t){let i=this.cache,s=e.length,r=ah(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dm,r[a])}function _b(n,e,t){let i=this.cache,s=e.length,r=ah(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=oh(Im):a=Nm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function xb(n,e,t){let i=this.cache,s=e.length,r=ah(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lm,r[a])}function vb(n){switch(n){case 5126:return eb;case 35664:return tb;case 35665:return ib;case 35666:return nb;case 35674:return sb;case 35675:return rb;case 35676:return ab;case 5124:case 35670:return ob;case 35667:case 35671:return lb;case 35668:case 35672:return cb;case 35669:case 35673:return hb;case 5125:return ub;case 36294:return db;case 36295:return fb;case 36296:return pb;case 35678:case 36198:case 36298:case 36306:case 35682:return mb;case 35679:case 36299:case 36307:return gb;case 35680:case 36300:case 36308:case 36293:return _b;case 36289:case 36303:case 36311:case 36292:return xb}}var pd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Qy(t.type)}},md=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vb(t.type)}},gd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},dd=/(\w+)(\])?(\[|\.)?/g;function fm(n,e){n.seq.push(e),n.map[e.id]=e}function yb(n,e,t){let i=n.name,s=i.length;for(dd.lastIndex=0;;){let r=dd.exec(i),a=dd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fm(t,c===void 0?new pd(o,n,e):new md(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new gd(o),fm(t,u)),t=u}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);yb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function pm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var bb=37297,Mb=0;function Sb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var mm=new Ze;function wb(n){st._getMatrix(mm,st.workingColorSpace,n);let e=`mat3( ${mm.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Pa:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function gm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Sb(n.getShaderSource(e),o)}else return r}function Tb(n,e){let t=wb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Eb={[uo]:"Linear",[fo]:"Reinhard",[po]:"Cineon",[Us]:"ACESFilmic",[go]:"AgX",[_o]:"Neutral",[mo]:"Custom"};function Ab(n,e){let t=Eb[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sh=new D;function Rb(){st.getLuminanceCoefficients(sh);let n=sh.x.toFixed(4),e=sh.y.toFixed(4),t=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function Pb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ib(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ao(n){return n!==""}function _m(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lb=/^[ \t]*#include +<([\w\d./]+)>/gm;function _d(n){return n.replace(Lb,Db)}function Db(n,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _d(t)}var Nb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vm(n){return n.replace(Nb,Fb)}function Fb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ym(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ub={[ho]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function Ob(n){return Ub[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kb={[Hr]:"ENVMAP_MODE_REFRACTION"};function Bb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":kb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zb={[mc]:"ENVMAP_BLENDING_MULTIPLY",[Fp]:"ENVMAP_BLENDING_MIX",[Up]:"ENVMAP_BLENDING_ADD"};function Hb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":zb[n.combine]||"ENVMAP_BLENDING_NONE"}function Gb(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ob(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Bb(t),u=Hb(t),d=Cb(t),f=Pb(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ao).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ao).join(`
`),m.length>0&&(m+=`
`)):(_=[ym(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),m=[ym(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_n?"#define TONE_MAPPING":"",t.toneMapping!==_n?tt.tonemapping_pars_fragment:"",t.toneMapping!==_n?Ab("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Tb("linearToOutputTexel",t.outputColorSpace),Rb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ao).join(`
`)),a=_d(a),a=_m(a,t),a=xm(a,t),o=_d(o),o=_m(o,t),o=xm(o,t),a=vm(a),o=vm(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,M=g+m+o,b=pm(s,s.VERTEX_SHADER,v),E=pm(s,s.FRAGMENT_SHADER,M);s.attachShader(p,b),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(A){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(E)||"",L=P.trim(),B=I.trim(),V=N.trim(),k=!0,ne=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,E);else{let X=gm(s,b,"vertex"),j=gm(s,E,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+X+`
`+j)}else L!==""?Xe("WebGLProgram: Program Info Log:",L):(B===""||V==="")&&(ne=!1);ne&&(A.diagnostics={runnable:k,programLog:L,vertexShader:{log:B,prefix:_},fragmentShader:{log:V,prefix:m}})}s.deleteShader(b),s.deleteShader(E),x=new Vr(s,p),y=Ib(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,bb)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=E,this}var Vb=0,xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new vd(e),t.set(e,i)),i}},vd=class{constructor(e){this.id=Vb++,this.code=e,this.usedTimes=0}};function Wb(n){return n===ds||n===So||n===wo}function Xb(n,e,t,i,s,r){let a=new Rr,o=new xd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,y,R,A,P,I){let N=A.fog,L=P.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||B,V),ne=d[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ie=j!==void 0?j.length:0,Ae=0;L.morphAttributes.position!==void 0&&(Ae=1),L.morphAttributes.normal!==void 0&&(Ae=2),L.morphAttributes.color!==void 0&&(Ae=3);let ke,Y,xe,Ee;if(ne){let Me=vn[ne];ke=Me.vertexShader,Y=Me.fragmentShader}else{ke=x.vertexShader,Y=x.fragmentShader;let Me=o.getVertexShaderStage(x),yt=o.getFragmentShaderStage(x);o.update(x,Me,yt),xe=Me.id,Ee=yt.id}let He=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Ge=P.isInstancedMesh===!0,Pt=P.isBatchedMesh===!0,We=!!x.map,it=!!x.matcap,at=!!k,te=at&&k.isPMREMTexture===!0,ue=!!x.aoMap,le=!!x.lightMap,Re=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,Ke=!!x.displacementMap,Fe=!!x.emissiveMap,ot=!!x.metalnessMap,lt=!!x.roughnessMap,gt=x.anisotropy>0,O=x.clearcoat>0,Ht=x.diffuseRoughness>0,nt=x.dispersion>0,Tt=x.retroreflectivity>0,me=x.iridescence>0,Ot=x.sheen>0,Ve=x.transmission>0,Ye=gt&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,S=O&&!!x.clearcoatNormalMap,H=O&&!!x.clearcoatRoughnessMap,re=Ht&&!!x.diffuseRoughnessMap,Q=me&&!!x.iridescenceMap,ce=me&&!!x.iridescenceThicknessMap,ge=Ot&&!!x.sheenColorMap,Z=Ot&&!!x.sheenRoughnessMap,$=!!x.specularMap,de=!!x.specularColorMap,F=!!x.specularIntensityMap,J=Ve&&!!x.transmissionMap,q=Ve&&!!x.thicknessMap,fe=!!x.gradientMap,oe=!!x.alphaMap,he=x.alphaTest>0,Oe=!!x.alphaHash,Qe=!!x.extensions,ae=_n;x.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(ae=n.toneMapping);let ze=te?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,je={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:ke,fragmentShader:Y,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:Ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Pt,batchingColor:Pt&&P._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&P.instanceColor!==null,instancingMorph:Ge&&P.morphTexture!==null,outputColorSpace:He===null?n.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:We,matcap:it,envMap:at,envMapMode:at&&k.mapping,envMapPMREM:te,envMapMaxLod:te?ze.length-1:null,envMapSize:te?ze[0].width:null,aoMap:ue,lightMap:le,bumpMap:Re,normalMap:ve,displacementMap:Ke,emissiveMap:Fe,normalMapObjectSpace:ve&&x.normalMapType===Bp,normalMapTangentSpace:ve&&x.normalMapType===To,packedNormalMap:ve&&x.normalMapType===To&&Wb(x.normalMap.format),metalnessMap:ot,roughnessMap:lt,anisotropy:gt,anisotropyMap:Ye,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:Ht,diffuseRoughnessMap:re,dispersion:nt,retroreflection:Tt,iridescence:me,iridescenceMap:Q,iridescenceThicknessMap:ce,sheen:Ot,sheenColorMap:ge,sheenRoughnessMap:Z,specularMap:$,specularColorMap:de,specularIntensityMap:F,transmission:Ve,transmissionMap:J,thicknessMap:q,gradientMap:fe,opaque:x.transparent===!1&&x.blending===us&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:he,alphaHash:Oe,combine:x.combine,mapUv:We&&f(x.map.channel),aoMapUv:ue&&f(x.aoMap.channel),lightMapUv:le&&f(x.lightMap.channel),bumpMapUv:Re&&f(x.bumpMap.channel),normalMapUv:ve&&f(x.normalMap.channel),displacementMapUv:Ke&&f(x.displacementMap.channel),emissiveMapUv:Fe&&f(x.emissiveMap.channel),metalnessMapUv:ot&&f(x.metalnessMap.channel),roughnessMapUv:lt&&f(x.roughnessMap.channel),anisotropyMapUv:Ye&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:$&&f(x.specularMap.channel),specularColorMapUv:de&&f(x.specularColorMap.channel),specularIntensityMapUv:F&&f(x.specularIntensityMap.channel),transmissionMapUv:J&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:oe&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ve||gt),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(We||oe),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ae,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:I.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:We&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qt,flipSided:x.side===ri,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&x.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)y.push(R),y.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(y,x),g(y,x),y.push(n.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let y=d[x.type],R;if(y){let A=vn[y];R=tn.clone(A.uniforms)}else R=x.uniforms;return R}function M(x,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new Gb(n,y,x,s),c.push(R),h.set(y,R)),R}function b(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:T}}function qb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Yb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function bm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,m,g){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},n[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function l(d,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(d,f,p,_,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(d,f,p,_,m,g){let v=o(d,f,p,_,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||Yb),i.length>1&&i.sort(f||bm),s.length>1&&s.sort(f||bm)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Zb(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Mm,n.set(i,[a])):s>=r.length?(a=new Mm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function $b(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Pe};break;case"SpotLight":t={position:new D,direction:new D,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function Jb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Kb=0;function jb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Qb(n){let e=new $b,t=Jb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new ft,a=new ft;function o(c){let h=0,u=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,v=0,M=0,b=0,E=0,T=0,x=0,y=0,R=0,A=0;c.sort(jb);for(let I=0,N=c.length;I<N;I++){let L=c[I],B=L.color,V=L.intensity,k=L.distance,ne=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ds?ne=L.shadow.map.texture:ne=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*V,u+=B.g*V,d+=B.b*V;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],V);A++}else if(L.isSunLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,ie=t.get(L);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[p]=ie,i.sunShadowMap[p]=ne;let Ae=j.getViewportCount();for(let ke=0;ke<Ae;ke++)i.sunShadowMatrix[_+ke]=j.getMatrix(ke),i.sunShadowCascade[_+ke]=j._cascadeData[ke];_+=Ae,p++}i.sun[f]=X,f++}else if(L.isDirectionalLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,ie=t.get(L);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=ne,i.directionalShadowMatrix[m]=L.shadow.matrix,E++}i.directional[m]=X,m++}else if(L.isSpotLight){let X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(B).multiplyScalar(V),X.distance=k,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[v]=X;let j=L.shadow;if(L.map&&(i.spotLightMap[y]=L.map,y++,j.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[v]=j.matrix,L.castShadow){let ie=t.get(L);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,i.spotShadow[v]=ie,i.spotShadowMap[v]=ne,x++}v++}else if(L.isRectAreaLight){let X=e.get(L);X.color.copy(B).multiplyScalar(V),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=X,M++}else if(L.isPointLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let j=L.shadow,ie=t.get(L);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,ie.shadowCameraNear=j.camera.near,ie.shadowCameraFar=j.camera.far,i.pointShadow[g]=ie,i.pointShadowMap[g]=ne,i.pointShadowMatrix[g]=L.shadow.matrix,T++}i.point[g]=X,g++}else if(L.isHemisphereLight){let X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(V),X.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[b]=X,b++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==M||P.hemiLength!==b||P.numSunShadows!==p||P.numDirectionalShadows!==E||P.numPointShadows!==T||P.numSpotShadows!==x||P.numSpotMaps!==y||P.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=M,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+y-R,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=v,P.rectAreaLength=M,P.hemiLength=b,P.numSunShadows=p,P.numDirectionalShadows=E,P.numPointShadows=T,P.numSpotShadows=x,P.numSpotMaps=y,P.numLightProbes=A,i.version=Kb++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let b=c[v];if(b.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(b.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Sm(n){let e=new Qb(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function e1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Sm(n),e.set(s,[o])):r>=a.length?(o=new Sm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i1=`uniform sampler2D shadow_pass;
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
}`,n1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],s1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],wm=new ft,Eo=new D,fd=new D;function r1(n,e,t){let i=new rs,s=new ee,r=new ee,a=new At,o=new tc,l=new ic,c={},h=t.maxTextureSize,u={[hs]:ri,[ri]:hs,[Qt]:Qt},d=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:t1,fragmentShader:i1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ut;p.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ye(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ho;let g=this.type;this.render=function(T,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===gp&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ho);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),I=n.state;I.setBlending(zn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=T.length;L<B;L++){let V=T[L],k=V.shadow;if(k===void 0){Xe("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let ne=k.getFrameExtents();s.multiply(ne),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,k.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===zr){if(V.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new zt(s.x,s.y,{format:ds,type:Xt,minFilter:si,magFilter:si,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new kn(s.x,s.y,Wi),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=Un,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=jt,k.map.depthTexture.magFilter=jt}else V.isPointLight?(k.map=new Ro(s.x),k.map.depthTexture=new Ha(s.x,Qi)):(k.map=new zt(s.x,s.y),k.map.depthTexture=new kn(s.x,s.y,Qi)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=Un,this.type===ho?(k.map.depthTexture.compareFunction=X?Zu:Yu,k.map.depthTexture.minFilter=si,k.map.depthTexture.magFilter=si):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=jt,k.map.depthTexture.magFilter=jt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let j=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,y);let ie=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let Ae=0;Ae<j;Ae++){let ke=k.getCamera(Ae);if(V.isPointLight){let Y=k.camera,xe=k.matrix,Ee=V.distance||Y.far;Ee!==Y.far&&(Y.far=Ee,Y.updateProjectionMatrix()),Eo.setFromMatrixPosition(V.matrixWorld),Y.position.copy(Eo),fd.copy(Y.position),fd.add(n1[Ae]),Y.up.copy(s1[Ae]),Y.lookAt(fd),Y.updateMatrixWorld(),xe.makeTranslation(-Eo.x,-Eo.y,-Eo.z),wm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(wm,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,Ae),n.clear();else{Ae===0&&(n.setRenderTarget(k.map),n.clear());let Y=k.getViewport(Ae);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),I.viewport(a)}i=k.getFrustum(Ae),b(x,y,ke,V,ie,this.type)}k.isPointLightShadow!==!0&&this.type===zr&&v(k,y),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,A,P)};function v(T,x){let y=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new zt(s.x,s.y,{format:ds,type:Xt}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,y,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,y,f,_,null)}function M(T,x,y,R){let A=null,P=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)A=P;else if(A=y.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=A.uuid,N=x.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let B=L[N];B===void 0&&(B=A.clone(),L[N]=B,x.addEventListener("dispose",E)),A=B}if(A.visible=x.visible,A.wireframe=x.wireframe,R===zr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=n.properties.get(A);I.light=y}return A}function b(T,x,y,R,A,P){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===zr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let L=e.update(T),B=T.material;if(Array.isArray(B)){let V=L.groups;for(let k=0,ne=V.length;k<ne;k++){let X=V[k],j=B[X.materialIndex];if(j&&j.visible){let ie=M(T,j,R,P);T.onBeforeShadow(n,T,x,y,L,ie,X),n.renderBufferDirect(y,null,L,ie,T,X),T.onAfterShadow(n,T,x,y,L,ie,X)}}}else if(B.visible){let V=M(T,B,R,P);T.onBeforeShadow(n,T,x,y,L,V,null),n.renderBufferDirect(y,null,L,V,T,null),T.onAfterShadow(n,T,x,y,L,V,null)}}let N=T.children;for(let L=0,B=N.length;L<B;L++)b(N[L],x,y,R,A,P)}function E(T){T.target.removeEventListener("dispose",E);for(let y in c){let R=c[y],A=T.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function a1(n,e){function t(){let F=!1,J=new At,q=null,fe=new At(0,0,0,0);return{setMask:function(oe){q!==oe&&!F&&(n.colorMask(oe,oe,oe,oe),q=oe)},setLocked:function(oe){F=oe},setClear:function(oe,he,Oe,Qe,ae){ae===!0&&(oe*=Qe,he*=Qe,Oe*=Qe),J.set(oe,he,Oe,Qe),fe.equals(J)===!1&&(n.clearColor(oe,he,Oe,Qe),fe.copy(J))},reset:function(){F=!1,q=null,fe.set(-1,0,0,0)}}}function i(){let F=!1,J=!1,q=null,fe=null,oe=null;return{setReversed:function(he){if(J!==he){let Oe=e.get("EXT_clip_control");he?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),J=he;let Qe=oe;oe=null,this.setClear(Qe)}},getReversed:function(){return J},setTest:function(he){he?be(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(he){q!==he&&!F&&(n.depthMask(he),q=he)},setFunc:function(he){if(J&&(he=$p[he]),fe!==he){switch(he){case Ul:n.depthFunc(n.NEVER);break;case Ol:n.depthFunc(n.ALWAYS);break;case kl:n.depthFunc(n.LESS);break;case Mr:n.depthFunc(n.LEQUAL);break;case Bl:n.depthFunc(n.EQUAL);break;case zl:n.depthFunc(n.GEQUAL);break;case Hl:n.depthFunc(n.GREATER);break;case Gl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=he}},setLocked:function(he){F=he},setClear:function(he){oe!==he&&(oe=he,J&&(he=1-he),n.clearDepth(he))},reset:function(){F=!1,q=null,fe=null,oe=null,J=!1}}}function s(){let F=!1,J=null,q=null,fe=null,oe=null,he=null,Oe=null,Qe=null,ae=null;return{setTest:function(ze){F||(ze?be(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(ze){J!==ze&&!F&&(n.stencilMask(ze),J=ze)},setFunc:function(ze,je,Me){(q!==ze||fe!==je||oe!==Me)&&(n.stencilFunc(ze,je,Me),q=ze,fe=je,oe=Me)},setOp:function(ze,je,Me){(he!==ze||Oe!==je||Qe!==Me)&&(n.stencilOp(ze,je,Me),he=ze,Oe=je,Qe=Me)},setLocked:function(ze){F=ze},setClear:function(ze){ae!==ze&&(n.clearStencil(ze),ae=ze)},reset:function(){F=!1,J=null,q=null,fe=null,oe=null,he=null,Oe=null,Qe=null,ae=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,b=null,E=null,T=null,x=null,y=new Pe(0,0,0),R=0,A=!1,P=null,I=null,N=null,L=null,B=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ne=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=ne>=1):X.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=ne>=2);let j=null,ie={},Ae=n.getParameter(n.SCISSOR_BOX),ke=n.getParameter(n.VIEWPORT),Y=new At().fromArray(Ae),xe=new At().fromArray(ke);function Ee(F,J,q,fe){let oe=new Uint8Array(4),he=n.createTexture();n.bindTexture(F,he),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<q;Oe++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(J+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return he}let He={};He[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),He[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),He[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(n.DEPTH_TEST),a.setFunc(Mr),Re(!1),ve(Fu),be(n.CULL_FACE),ue(zn);function be(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Ge(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Pt(F,J){return d[F]!==J?(n.bindFramebuffer(F,J),d[F]=J,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=J),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=J),!0):!1}function We(F,J){let q=p,fe=!1;if(F){q=f.get(J),q===void 0&&(q=[],f.set(J,q));let oe=F.textures;if(q.length!==oe.length||q[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Oe=oe.length;he<Oe;he++)q[he]=n.COLOR_ATTACHMENT0+he;q.length=oe.length,fe=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,fe=!0);fe&&n.drawBuffers(q)}function it(F){return _!==F?(n.useProgram(F),_=F,!0):!1}let at={[Fs]:n.FUNC_ADD,[xp]:n.FUNC_SUBTRACT,[vp]:n.FUNC_REVERSE_SUBTRACT};at[yp]=n.MIN,at[bp]=n.MAX;let te={[Mp]:n.ZERO,[Sp]:n.ONE,[wp]:n.SRC_COLOR,[ku]:n.SRC_ALPHA,[Pp]:n.SRC_ALPHA_SATURATE,[Rp]:n.DST_COLOR,[Ep]:n.DST_ALPHA,[Tp]:n.ONE_MINUS_SRC_COLOR,[Bu]:n.ONE_MINUS_SRC_ALPHA,[Cp]:n.ONE_MINUS_DST_COLOR,[Ap]:n.ONE_MINUS_DST_ALPHA,[Ip]:n.CONSTANT_COLOR,[Lp]:n.ONE_MINUS_CONSTANT_COLOR,[Dp]:n.CONSTANT_ALPHA,[Np]:n.ONE_MINUS_CONSTANT_ALPHA};function ue(F,J,q,fe,oe,he,Oe,Qe,ae,ze){if(F===zn){m===!0&&(Ge(n.BLEND),m=!1);return}if(m===!1&&(be(n.BLEND),m=!0),F!==_p){if(F!==g||ze!==A){if((v!==Fs||E!==Fs)&&(n.blendEquation(n.FUNC_ADD),v=Fs,E=Fs),ze)switch(F){case us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Si:n.blendFunc(n.ONE,n.ONE);break;case Uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ou:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qe("WebGLState: Invalid blending: ",F);break}else switch(F){case us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Si:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Uu:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",F);break}M=null,b=null,T=null,x=null,y.set(0,0,0),R=0,g=F,A=ze}return}oe=oe||J,he=he||q,Oe=Oe||fe,(J!==v||oe!==E)&&(n.blendEquationSeparate(at[J],at[oe]),v=J,E=oe),(q!==M||fe!==b||he!==T||Oe!==x)&&(n.blendFuncSeparate(te[q],te[fe],te[he],te[Oe]),M=q,b=fe,T=he,x=Oe),(Qe.equals(y)===!1||ae!==R)&&(n.blendColor(Qe.r,Qe.g,Qe.b,ae),y.copy(Qe),R=ae),g=F,A=!1}function le(F,J){F.side===Qt?Ge(n.CULL_FACE):be(n.CULL_FACE);let q=F.side===ri;J&&(q=!q),Re(q),F.blending===us&&F.transparent===!1?ue(zn):ue(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let fe=F.stencilWrite;o.setTest(fe),fe&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Fe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(F){P!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),P=F)}function ve(F){F!==pp?(be(n.CULL_FACE),F!==I&&(F===Fu?n.cullFace(n.BACK):F===mp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),I=F}function Ke(F){F!==N&&(k&&n.lineWidth(F),N=F)}function Fe(F,J,q){F?(be(n.POLYGON_OFFSET_FILL),(L!==J||B!==q)&&(L=J,B=q,a.getReversed()&&(J=-J,q=-q),n.polygonOffset(J,q))):Ge(n.POLYGON_OFFSET_FILL)}function ot(F){F?be(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function lt(F){F===void 0&&(F=n.TEXTURE0+V-1),j!==F&&(n.activeTexture(F),j=F)}function gt(F,J,q){q===void 0&&(j===null?q=n.TEXTURE0+V-1:q=j);let fe=ie[q];fe===void 0&&(fe={type:void 0,texture:void 0},ie[q]=fe),(fe.type!==F||fe.texture!==J)&&(j!==q&&(n.activeTexture(q),j=q),n.bindTexture(F,J||He[F]),fe.type=F,fe.texture=J)}function O(){let F=ie[j];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ht(){try{n.compressedTexImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function nt(){try{n.compressedTexImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function Tt(){try{n.texSubImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function me(){try{n.texSubImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function Ot(){try{n.compressedTexSubImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function Ye(){try{n.texStorage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function C(){try{n.texStorage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function S(){try{n.texImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function H(){try{n.texImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function re(F){return u[F]!==void 0?u[F]:n.getParameter(F)}function Q(F,J){u[F]!==J&&(n.pixelStorei(F,J),u[F]=J)}function ce(F){Y.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Y.copy(F))}function ge(F){xe.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),xe.copy(F))}function Z(F,J){let q=c.get(J);q===void 0&&(q=new WeakMap,c.set(J,q));let fe=q.get(F);fe===void 0&&(fe=n.getUniformBlockIndex(J,F.name),n.uniformBlockBinding(J,fe,fe),q.set(F,fe))}function $(F,J,q){let oe=c.get(J).get(F);l[oe]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,q),l[oe]=q)}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ie={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,b=null,E=null,T=null,x=null,y=new Pe(0,0,0),R=0,A=!1,P=null,I=null,N=null,L=null,B=null,Y.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:Ge,bindFramebuffer:Pt,drawBuffers:We,useProgram:it,setBlending:ue,setMaterial:le,setFlipSided:Re,setCullFace:ve,setLineWidth:Ke,setPolygonOffset:Fe,setScissorTest:ot,activeTexture:lt,bindTexture:gt,unbindTexture:O,compressedTexImage2D:Ht,compressedTexImage3D:nt,texImage2D:S,texImage3D:H,pixelStorei:Q,getParameter:re,updateUBOMapping:Z,uniformBlockBinding:$,texStorage2D:Ye,texStorage3D:C,texSubImage2D:Tt,texSubImage3D:me,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ve,scissor:ce,viewport:ge,reset:de}}function o1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return m?new OffscreenCanvas(C,S):Ia("canvas")}function v(C,S,H){let re=1,Q=Ye(C);if((Q.width>H||Q.height>H)&&(re=H/Math.max(Q.width,Q.height)),re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ce=Math.floor(re*Q.width),ge=Math.floor(re*Q.height);d===void 0&&(d=g(ce,ge));let Z=S?g(ce,ge):d;return Z.width=ce,Z.height=ge,Z.getContext("2d").drawImage(C,0,0,ce,ge),Xe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ce+"x"+ge+")."),Z}else return"data"in C&&Xe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function M(C){return C.generateMipmaps}function b(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,S,H,re,Q,ce=!1){if(C!==null){if(n[C]!==void 0)return n[C];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ge;re&&(ge=e.get("EXT_texture_norm16"),ge||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===n.RED&&(H===n.FLOAT&&(Z=n.R32F),H===n.HALF_FLOAT&&(Z=n.R16F),H===n.UNSIGNED_BYTE&&(Z=n.R8),H===n.UNSIGNED_SHORT&&ge&&(Z=ge.R16_EXT),H===n.SHORT&&ge&&(Z=ge.R16_SNORM_EXT)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.R8UI),H===n.UNSIGNED_SHORT&&(Z=n.R16UI),H===n.UNSIGNED_INT&&(Z=n.R32UI),H===n.BYTE&&(Z=n.R8I),H===n.SHORT&&(Z=n.R16I),H===n.INT&&(Z=n.R32I)),S===n.RG&&(H===n.FLOAT&&(Z=n.RG32F),H===n.HALF_FLOAT&&(Z=n.RG16F),H===n.UNSIGNED_BYTE&&(Z=n.RG8),H===n.UNSIGNED_SHORT&&ge&&(Z=ge.RG16_EXT),H===n.SHORT&&ge&&(Z=ge.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RG8UI),H===n.UNSIGNED_SHORT&&(Z=n.RG16UI),H===n.UNSIGNED_INT&&(Z=n.RG32UI),H===n.BYTE&&(Z=n.RG8I),H===n.SHORT&&(Z=n.RG16I),H===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),H===n.UNSIGNED_INT&&(Z=n.RGB32UI),H===n.BYTE&&(Z=n.RGB8I),H===n.SHORT&&(Z=n.RGB16I),H===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),H===n.UNSIGNED_INT&&(Z=n.RGBA32UI),H===n.BYTE&&(Z=n.RGBA8I),H===n.SHORT&&(Z=n.RGBA16I),H===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&(H===n.UNSIGNED_SHORT&&ge&&(Z=ge.RGB16_EXT),H===n.SHORT&&ge&&(Z=ge.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),S===n.RGBA){let $=ce?Pa:st.getTransfer(Q);H===n.FLOAT&&(Z=n.RGBA32F),H===n.HALF_FLOAT&&(Z=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Z=$===_t?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ge&&(Z=ge.RGBA16_EXT),H===n.SHORT&&ge&&(Z=ge.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(C,S){let H;return C?S===null||S===Qi||S===ks?H=n.DEPTH24_STENCIL8:S===Wi?H=n.DEPTH32F_STENCIL8:S===Gr&&(H=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qi||S===ks?H=n.DEPTH_COMPONENT24:S===Wi?H=n.DEPTH_COMPONENT32F:S===Gr&&(H=n.DEPTH_COMPONENT16),H}function y(C,S){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==jt&&C.minFilter!==si?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function R(C){let S=new WeakRef(C);i.get(C).__ref=S,p.add(S),_.register(C,S,S)}function A(C){let S=i.get(C).__ref;S!==void 0&&(p.delete(S),_.unregister(S))}function P(C){N(C.target)}function I(C){L(C.target)}function N(C){C.removeEventListener("dispose",P),A(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function L(C){C.removeEventListener("dispose",I),A(C),ne(C)}function B(){for(let C of p){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):N(S))}p.clear(),u.clear()}function V(C){let S=i.get(C);if(S.__webglInit===void 0)return;let H=C.source,re=f.get(H);if(re){let Q=re[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(C),Object.keys(re).length===0&&f.delete(H)}i.remove(C)}function k(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let H=C.source,re=f.get(H);delete re[S.__cacheKey],a.memory.textures--}function ne(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&N(H),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ce=0;ce<S.__webglFramebuffer[Q].length;ce++)n.deleteFramebuffer(S.__webglFramebuffer[Q][ce]);else n.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[Q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let re=C.textures;for(let Q=0,ce=re.length;Q<ce;Q++){let ge=i.get(re[Q]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(re[Q])}i.remove(C)}let X=0;function j(){X=0}function ie(){return X}function Ae(C){X=C}function ke(){let C=X;return C>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function Y(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function xe(C,S){let H=i.get(C);if(C.isVideoTexture&&Ot(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let re=C.image;if(re===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{le(H,C,S);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function Ee(C,S){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){le(H,C,S);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function He(C,S){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){le(H,C,S);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function be(C,S){let H=i.get(C);if(C.version>0&&H.__version!==C.version){Re(H,C,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}let Ge={[Sr]:n.REPEAT,[cn]:n.CLAMP_TO_EDGE,[Vl]:n.MIRRORED_REPEAT},Pt={[jt]:n.NEAREST,[Op]:n.NEAREST_MIPMAP_NEAREST,[xo]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[xc]:n.LINEAR_MIPMAP_NEAREST,[Hn]:n.LINEAR_MIPMAP_LINEAR},We={[Hp]:n.NEVER,[$u]:n.ALWAYS,[Gp]:n.LESS,[Yu]:n.LEQUAL,[Vp]:n.EQUAL,[Zu]:n.GEQUAL,[Wp]:n.GREATER,[Xp]:n.NOTEQUAL};function it(C,S){if(S.type===Wi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===si||S.magFilter===xc||S.magFilter===xo||S.magFilter===Hn||S.minFilter===si||S.minFilter===xc||S.minFilter===xo||S.minFilter===Hn)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Ge[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ge[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ge[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Pt[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Pt[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,We[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===jt||S.minFilter!==xo&&S.minFilter!==Hn||S.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function at(C,S){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",P),R(S));let re=S.source,Q=f.get(re);Q===void 0&&(Q={},f.set(re,Q));let ce=Y(S);if(ce!==C.__cacheKey){Q[ce]===void 0&&(Q[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[ce].usedTimes++;let ge=Q[C.__cacheKey];ge!==void 0&&(Q[C.__cacheKey].usedTimes--,ge.usedTimes===0&&k(S)),C.__cacheKey=ce,C.__webglTexture=Q[ce].texture}return H}function te(C,S,H){return Math.floor(Math.floor(C/H)/S)}function ue(C,S,H,re){let ce=C.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,H,re,S.data);else{ce.sort((F,J)=>F.start-J.start);let ge=0;for(let F=1;F<ce.length;F++){let J=ce[ge],q=ce[F],fe=J.start+J.count,oe=te(q.start,S.width,4),he=te(J.start,S.width,4);q.start<=fe+1&&oe===he&&te(q.start+q.count-1,S.width,4)===oe?J.count=Math.max(J.count,q.start+q.count-J.start):(++ge,ce[ge]=q)}ce.length=ge+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),$=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let F=0,J=ce.length;F<J;F++){let q=ce[F],fe=Math.floor(q.start/4),oe=Math.ceil(q.count/4),he=fe%S.width,Oe=Math.floor(fe/S.width),Qe=oe,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(n.TEXTURE_2D,0,he,Oe,Qe,ae,H,re,S.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,$),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function le(C,S,H){let re=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(re=n.TEXTURE_3D);let Q=at(C,S),ce=S.source;t.bindTexture(re,C.__webglTexture,n.TEXTURE0+H);let ge=i.get(ce);if(ce.version!==ge.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ae=st.getPrimaries(st.workingColorSpace),ze=S.colorSpace===Vn?null:st.getPrimaries(S.colorSpace),je=S.colorSpace===Vn||ae===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let $=v(S.image,!1,s.maxTextureSize);$=Ve(S,$);let de=r.convert(S.format,S.colorSpace),F=r.convert(S.type),J=T(S.internalFormat,de,F,S.normalized,S.colorSpace,S.isVideoTexture);it(re,S);let q,fe=S.mipmaps,oe=S.isVideoTexture!==!0,he=ge.__version===void 0||Q===!0,Oe=ce.dataReady,Qe=y(S,$);if(S.isDepthTexture)J=x(S.format===Gn,S.type),he&&(oe?t.texStorage2D(n.TEXTURE_2D,1,J,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,J,$.width,$.height,0,de,F,null));else if(S.isDataTexture)if(fe.length>0){oe&&he&&t.texStorage2D(n.TEXTURE_2D,Qe,J,fe[0].width,fe[0].height);for(let ae=0,ze=fe.length;ae<ze;ae++)q=fe[ae],oe?Oe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,q.width,q.height,de,F,q.data):t.texImage2D(n.TEXTURE_2D,ae,J,q.width,q.height,0,de,F,q.data);S.generateMipmaps=!1}else oe?(he&&t.texStorage2D(n.TEXTURE_2D,Qe,J,$.width,$.height),Oe&&ue(S,$,de,F)):t.texImage2D(n.TEXTURE_2D,0,J,$.width,$.height,0,de,F,$.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){oe&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,J,fe[0].width,fe[0].height,$.depth);for(let ae=0,ze=fe.length;ae<ze;ae++)if(q=fe[ae],S.format!==en)if(de!==null)if(oe){if(Oe)if(S.layerUpdates.size>0){let je=ad(q.width,q.height,S.format,S.type);for(let Me of S.layerUpdates){let yt=q.data.subarray(Me*je/q.data.BYTES_PER_ELEMENT,(Me+1)*je/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Me,q.width,q.height,1,de,yt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,q.width,q.height,$.depth,de,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,J,q.width,q.height,$.depth,0,q.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,q.width,q.height,$.depth,de,F,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,J,q.width,q.height,$.depth,0,de,F,q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{oe&&he&&t.texStorage2D(n.TEXTURE_2D,Qe,J,fe[0].width,fe[0].height);for(let ae=0,ze=fe.length;ae<ze;ae++)q=fe[ae],S.format!==en?de!==null?oe?Oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,q.width,q.height,de,q.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,J,q.width,q.height,0,q.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Oe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,q.width,q.height,de,F,q.data):t.texImage2D(n.TEXTURE_2D,ae,J,q.width,q.height,0,de,F,q.data)}else if(S.isDataArrayTexture)if(oe){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,J,$.width,$.height,$.depth),Oe)if(S.layerUpdates.size>0){let ae=ad($.width,$.height,S.format,S.type);for(let ze of S.layerUpdates){let je=$.data.subarray(ze*ae/$.data.BYTES_PER_ELEMENT,(ze+1)*ae/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ze,$.width,$.height,1,de,F,je)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,de,F,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,J,$.width,$.height,$.depth,0,de,F,$.data);else if(S.isData3DTexture)oe?(he&&t.texStorage3D(n.TEXTURE_3D,Qe,J,$.width,$.height,$.depth),Oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,de,F,$.data)):t.texImage3D(n.TEXTURE_3D,0,J,$.width,$.height,$.depth,0,de,F,$.data);else if(S.isFramebufferTexture){if(he)if(oe)t.texStorage2D(n.TEXTURE_2D,Qe,J,$.width,$.height);else{let ae=$.width,ze=$.height;for(let je=0;je<Qe;je++)t.texImage2D(n.TEXTURE_2D,je,J,ae,ze,0,de,F,null),ae>>=1,ze>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),$.parentNode!==ae){ae.appendChild($),u.add(S),ae.onpaint=ze=>{let je=ze.changedElements;for(let Me of u)je.includes(Me.image)&&(Me.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,$);else{let je=n.RGBA,Me=n.RGBA,yt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,je,Me,yt,$)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(oe&&he){let ae=Ye(fe[0]);t.texStorage2D(n.TEXTURE_2D,Qe,J,ae.width,ae.height)}for(let ae=0,ze=fe.length;ae<ze;ae++)q=fe[ae],oe?Oe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,de,F,q):t.texImage2D(n.TEXTURE_2D,ae,J,de,F,q);S.generateMipmaps=!1}else if(oe){if(he){let ae=Ye($);t.texStorage2D(n.TEXTURE_2D,Qe,J,ae.width,ae.height)}Oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,F,$)}else t.texImage2D(n.TEXTURE_2D,0,J,de,F,$);M(S)&&S.mipmapsAutoUpdate===!0&&b(re),ge.__version=ce.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Re(C,S,H){if(S.image.length!==6)return;let re=at(C,S),Q=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);let ce=i.get(Q);if(Q.version!==ce.__version||re===!0){t.activeTexture(n.TEXTURE0+H);let ge=st.getPrimaries(st.workingColorSpace),Z=S.colorSpace===Vn?null:st.getPrimaries(S.colorSpace),$=S.colorSpace===Vn||ge===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let de=S.isCompressedTexture||S.image[0].isCompressedTexture,F=S.image[0]&&S.image[0].isDataTexture,J=[];for(let Me=0;Me<6;Me++)!de&&!F?J[Me]=v(S.image[Me],!0,s.maxCubemapSize):J[Me]=F?S.image[Me].image:S.image[Me],J[Me]=Ve(S,J[Me]);let q=J[0],fe=r.convert(S.format,S.colorSpace),oe=r.convert(S.type),he=T(S.internalFormat,fe,oe,S.normalized,S.colorSpace),Oe=S.isVideoTexture!==!0,Qe=ce.__version===void 0||re===!0,ae=Q.dataReady,ze=y(S,q);it(n.TEXTURE_CUBE_MAP,S);let je;if(S.isDepthTexture){if(he=x(S.format===Gn,S.type),Qe)if(Oe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,q.width,q.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,q.width,q.height,0,fe,oe,null)}else if(de){Oe&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,he,q.width,q.height);for(let Me=0;Me<6;Me++){je=J[Me].mipmaps;for(let yt=0;yt<je.length;yt++){let $t=je[yt];S.format!==en?fe!==null?Oe?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,yt,0,0,$t.width,$t.height,fe,$t.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,yt,he,$t.width,$t.height,0,$t.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,yt,0,0,$t.width,$t.height,fe,oe,$t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,yt,he,$t.width,$t.height,0,fe,oe,$t.data)}}}else{if(je=S.mipmaps,Oe&&Qe){je.length>0&&ze++;let Me=Ye(J[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,he,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(F){Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,J[Me].width,J[Me].height,fe,oe,J[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,J[Me].width,J[Me].height,0,fe,oe,J[Me].data);for(let yt=0;yt<je.length;yt++){let Kn=je[yt].image[Me].image;Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,yt+1,0,0,Kn.width,Kn.height,fe,oe,Kn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,yt+1,he,Kn.width,Kn.height,0,fe,oe,Kn.data)}}else{Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,fe,oe,J[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,fe,oe,J[Me]);for(let yt=0;yt<je.length;yt++){let $t=je[yt];Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,yt+1,0,0,fe,oe,$t.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,yt+1,he,fe,oe,$t.image[Me])}}}M(S)&&S.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ce.__version=Q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ve(C,S,H,re,Q,ce){let ge=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),$=T(H.internalFormat,ge,Z,H.normalized,H.colorSpace),de=i.get(S),F=i.get(H);if(F.__renderTarget=S,!de.__hasExternalTextures){let J=Math.max(1,S.width>>ce),q=Math.max(1,S.height>>ce);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ce,$,J,q,S.depth,0,ge,Z,null):t.texImage2D(Q,ce,$,J,q,0,ge,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),me(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,Q,F.__webglTexture,0,Tt(S)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,Q,F.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(C,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let re=S.depthTexture,Q=re&&re.isDepthTexture?re.type:null,ce=x(S.stencilBuffer,Q),ge=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(S),ce,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(S),ce,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ce,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,C)}else{let re=S.textures;for(let Q=0;Q<re.length;Q++){let ce=re[Q],ge=r.convert(ce.format,ce.colorSpace),Z=r.convert(ce.type),$=T(ce.internalFormat,ge,Z,ce.normalized,ce.colorSpace);me(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(S),$,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(S),$,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,$,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(C,S,H){let re=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(S.depthTexture);Q.__renderTarget=S;let ce=re?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||ce.width!==S.width||ce.height!==S.height)&&(ce.width=S.width,ce.height=S.height,S.depthTexture.needsUpdate=!0),re?be(S.depthTexture,0):xe(S.depthTexture,0);let ge=Q.__webglTexture,Z=Tt(S),$=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,de=S.depthTexture.format===Gn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Un)me(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,$,ge,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,de,$,ge,0);else if(S.depthTexture.format===Gn)me(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,$,ge,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,de,$,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(C){let S=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let re=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),re){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,re.removeEventListener("dispose",Q)};re.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=re}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let re=0;re<6;re++)Fe(S.__webglFramebuffer[re],C,re);else C.texture.mipmaps.length>0?Fe(S.__webglFramebuffer[0],C,0):Fe(S.__webglFramebuffer,C,0);else if(H){S.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[re]),S.__webglDepthbuffer[re]===void 0)S.__webglDepthbuffer[re]=n.createRenderbuffer(),Ke(S.__webglDepthbuffer[re],C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ce)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ke(S.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(C,S,H){let re=i.get(C);S!==void 0&&ve(re.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ot(C)}function gt(C){let S=C.texture,H=i.get(C),re=i.get(S);C.addEventListener("dispose",I),R(C);let Q=C.textures,ce=C.isWebGLCubeRenderTarget===!0,ge=Q.length>1;if(ge||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=S.version,a.memory.textures++),ce){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let $=0;$<S.mipmaps.length;$++)H.__webglFramebuffer[Z][$]=n.createFramebuffer()}else H.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)H.__webglFramebuffer[Z]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ge)for(let Z=0,$=Q.length;Z<$;Z++){let de=i.get(Q[Z]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&me(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let $=Q[Z];H.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let de=r.convert($.format,$.colorSpace),F=r.convert($.type),J=T($.internalFormat,de,F,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),q=Tt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,J,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ke(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),it(n.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)ve(H.__webglFramebuffer[Z][$],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else ve(H.__webglFramebuffer[Z],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(S)?b(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let Z=0,$=Q.length;Z<$;Z++){let de=Q[Z],F=i.get(de),J=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,F.__webglTexture),it(J,de),ve(H.__webglFramebuffer,C,de,n.COLOR_ATTACHMENT0+Z,J,0),M(de)&&b(J)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,re.__webglTexture),it(Z,S),S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)ve(H.__webglFramebuffer[$],C,S,n.COLOR_ATTACHMENT0,Z,$);else ve(H.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,Z,0);M(S)?b(Z):S.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ot(C)}function O(C){let S=C.textures;for(let H=0,re=S.length;H<re;H++){let Q=S[H];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let ce=E(C),ge=i.get(Q).__webglTexture;t.bindTexture(ce,ge),b(ce),t.unbindTexture()}}}let Ht=[];function nt(C){if(C.samples>0){if(me(C)===!1){let S=C.textures,H=C.width,re=C.height,Q=n.COLOR_BUFFER_BIT,ce=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(C),Z=S.length>1;if(Z)for(let de=0;de<S.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let de=0;de<S.length;de++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let F=i.get(S[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,H,re,0,0,H,re,Q,n.NEAREST),l===!0&&(Ht.length=0,Ht.push(n.COLOR_ATTACHMENT0+de),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ht.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let de=0;de<S.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let F=i.get(S[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Tt(C){return Math.min(s.maxSamples,C.samples)}function me(C){let S=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ot(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ve(C,S){let H=C.colorSpace,re=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Ca&&H!==Vn&&(st.getTransfer(H)===_t?(re!==en||Q!==Ei)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",H)),S}function Ye(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=j,this.getTextureUnits=ie,this.setTextureUnits=Ae,this.setTexture2D=xe,this.setTexture2DArray=Ee,this.setTexture3D=He,this.setTextureCube=be,this.rebindTextures=lt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=me,this.dispose=B}function l1(n,e){function t(i,s=Vn){let r,a=st.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hu)return n.BYTE;if(i===Gu)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===vc)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===Wi)return n.FLOAT;if(i===Xt)return n.HALF_FLOAT;if(i===Xu)return n.ALPHA;if(i===qu)return n.RGB;if(i===en)return n.RGBA;if(i===Un)return n.DEPTH_COMPONENT;if(i===Gn)return n.DEPTH_STENCIL;if(i===Mc)return n.RED;if(i===Sc)return n.RED_INTEGER;if(i===ds)return n.RG;if(i===wc)return n.RG_INTEGER;if(i===Tc)return n.RGBA_INTEGER;if(i===vo||i===yo||i===bo||i===Mo)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ec||i===Ac||i===Rc||i===Cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pc||i===Ic||i===Lc||i===Dc||i===Nc||i===So||i===Fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pc||i===Ic)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dc)return r.COMPRESSED_R11_EAC;if(i===Nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===So)return r.COMPRESSED_RG11_EAC;if(i===Fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Uc||i===Oc||i===kc||i===Bc||i===zc||i===Hc||i===Gc||i===Vc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===$c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Uc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$c)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jc||i===Kc||i===jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Jc)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qc||i===eh||i===wo||i===th)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var c1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h1=`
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

}`,yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dt({vertexShader:c1,fragmentShader:h1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ye(new Mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bd=class extends un{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new yd,g={},v=t.getContextAttributes(),M=null,b=null,E=[],T=[],x=new ee,y=null,R=null,A=new di;A.viewport=new At;let P=new di;P.viewport=new At;let I=[A,P],N=new fc,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let xe=E[Y];return xe===void 0&&(xe=new Cr,E[Y]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(Y){let xe=E[Y];return xe===void 0&&(xe=new Cr,E[Y]=xe),xe.getGripSpace()},this.getHand=function(Y){let xe=E[Y];return xe===void 0&&(xe=new Cr,E[Y]=xe),xe.getHandSpace()};function V(Y){let xe=T.indexOf(Y.inputSource);if(xe===-1)return;let Ee=E[xe];Ee!==void 0&&(Ee.update(Y.inputSource,Y.frame,c||a),Ee.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",ne);for(let Y=0;Y<E.length;Y++){let xe=T[Y];xe!==null&&(T[Y]=null,E[Y].disconnect(xe))}L=null,B=null,m.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(M),f=null,d=null,u=null,s=null,b=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,He=null,be=null;v.depth&&(be=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?Gn:Un,He=v.stencil?ks:Qi);let Ge={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new zt(d.textureWidth,d.textureHeight,{format:en,type:Ei,depthTexture:new kn(d.textureWidth,d.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new zt(f.framebufferWidth,f.framebufferHeight,{format:en,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(Y){for(let xe=0;xe<Y.removed.length;xe++){let Ee=Y.removed[xe],He=T.indexOf(Ee);He>=0&&(T[He]=null,E[He].disconnect(Ee))}for(let xe=0;xe<Y.added.length;xe++){let Ee=Y.added[xe],He=T.indexOf(Ee);if(He===-1){for(let Ge=0;Ge<E.length;Ge++)if(Ge>=T.length){T.push(Ee),He=Ge;break}else if(T[Ge]===null){T[Ge]=Ee,He=Ge;break}if(He===-1)break}let be=E[He];be&&be.connect(Ee)}}function X(Y,xe){xe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(xe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let xe=Y.near,Ee=Y.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),N.near=P.near=A.near=xe,N.far=P.far=A.far=Ee,(L!==N.near||B!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,B=N.far),N.layers.mask=Y.layers.mask|6,A.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let He=Y.parent,be=N.cameras;X(N,He);for(let Ge=0;Ge<be.length;Ge++)X(be[Ge],He);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,N,He)};function j(Y,xe,Ee){Ee===null?Y.matrix.copy(xe.matrixWorld):(Y.matrix.copy(Ee.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(xe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(xe.projectionMatrix),Y.projectionMatrixInverse.copy(xe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Er*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return g[Y]};let ie=null;function Ae(Y,xe){if(h=xe.getViewerPose(c||a),p=xe,h!==null){let Ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let He=!1;Ee.length!==N.cameras.length&&(N.cameras.length=0,He=!0);for(let We=0;We<Ee.length;We++){let it=Ee[We],at=null;if(f!==null)at=f.getViewport(it);else{let ue=u.getViewSubImage(d,it);at=ue.viewport,We===0&&(e.setRenderTargetTextures(b,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(b))}let te=I[We];te===void 0&&(te=new di,te.layers.enable(We),te.viewport=new At,I[We]=te),te.matrix.fromArray(it.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(it.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(at.x,at.y,at.width,at.height),We===0&&(N.matrix.copy(te.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),He===!0&&N.cameras.push(te)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let We=u.getDepthInformation(Ee[0]);We&&We.isValid&&We.texture&&m.init(We,s.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let We=0;We<Ee.length;We++){let it=Ee[We].camera;if(it){let at=g[it];at||(at=new Ga,g[it]=at);let te=u.getCameraImage(it);at.sourceTexture=te}}}}for(let Ee=0;Ee<E.length;Ee++){let He=T[Ee],be=E[Ee];He!==null&&be!==void 0&&be.update(He,xe,c||a)}ie&&ie(Y,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),p=null}let ke=new Tm;ke.setAnimationLoop(Ae),this.setAnimationLoop=function(Y){ie=Y},this.dispose=function(){}}},u1=new ft,Fm=new Ze;Fm.set(-1,0,0,0,1,0,0,0,1);function d1(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,nd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ri&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ri&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),M=v.envMap,b=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ri&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function f1(n,e,t,i){let s={},r={};function a(v,M){let b=M.program;i.uniformBlockBinding(v,b,s[v.id])}function o(v,M){let b=s[v.id];b===void 0&&(p(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",m));let E=M.program;i.updateUBOMapping(v,E);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let M=n.createBuffer(),b=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],b=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,x=b.length;T<x;T++){let y=b[T];if(Array.isArray(y))for(let R=0,A=y.length;R<A;R++)h(y[R],T,R,E);else h(y,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,M,b,E){if(d(v,M,b,E)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let R=0;R<x.length;R++){let A=x[R],P=_(A,!0);u(A,v.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function u(v,M,b){typeof v=="number"||typeof v=="boolean"?M[b]=v:v.isMatrix3?(M[b]=v.elements[0],M[b+1]=v.elements[1],M[b+2]=v.elements[2],M[b+3]=0,M[b+4]=v.elements[3],M[b+5]=v.elements[4],M[b+6]=v.elements[5],M[b+7]=0,M[b+8]=v.elements[6],M[b+9]=v.elements[7],M[b+10]=v.elements[8],M[b+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-b),b):v.toArray(M,b)}function d(v,M,b,E){let T=v.value,x=M+"_"+b;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let y=E[x],R=!1;for(let A=0;A<T.length;A++)f(T[A],y,A)===!0&&(R=!0);return R}return f(T,E,x)}function f(v,M,b){if(M[b]===void 0)return typeof v=="number"||typeof v=="boolean"?M[b]=v:ArrayBuffer.isView(v)?M[b]=v.slice():M[b]=v.clone(),!0;{let E=M[b];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let M=v.uniforms,b=0,E=16;for(let x=0,y=M.length;x<y;x++){let R=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,P=R.length;A<P;A++){let I=R[A],N=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(M[x])||Array.isArray(I.value),B=b;for(let k=0,ne=N.length;k<ne;k++){let X=N[k],j=_(X,L),ie=b%E,Ae=ie%j.boundary,ke=ie+Ae;b+=Ae,ke!==0&&E-ke<j.storage&&(b+=E-ke),k===0&&(B=b),b+=j.storage}let V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((b-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}let T=b%E;return T>0&&(b+=E-T),v.__size=b,v.__cache={},this}function _(v,M){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let M=v.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var p1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xn=null;function m1(){return xn===null&&(xn=new Cs(p1,16,16,ds,Xt),xn.name="DFG_LUT",xn.minFilter=si,xn.magFilter=si,xn.wrapS=cn,xn.wrapT=cn,xn.generateMipmaps=!1,xn.needsUpdate=!0),xn}var rh=class{constructor(e={}){let{canvas:t=qp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ei}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=f,m=new Set([Tc,wc,Sc]),g=new Set([Ei,Qi,Gr,ks,yc,bc]),v=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},E=null,T=null,x=[],y=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,I=null,N=null,L=null,B=null;this._outputColorSpace=ni;let V=0,k=0,ne=null,X=-1,j=null,ie=new At,Ae=new At,ke=null,Y=new Pe(0),xe=0,Ee=t.width,He=t.height,be=1,Ge=null,Pt=null,We=new At(0,0,Ee,He),it=new At(0,0,Ee,He),at=!1,te=new rs,ue=new $l,le=!1,Re=!1,ve=new ft,Ke=new D,Fe=new At,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function gt(){return ne===null?be:1}let O=i;function Ht(w,U){return t.getContext(w,U)}let nt,Tt,me,Ot,Ve,Ye,C,S,H,re,Q,ce,ge,Z,$,de,F,J,q,fe,oe,he,Oe;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Me,!1),O===null){let U="webgl2";if(O=Ht(U,w),O===null)throw Ht(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(w){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),qe("WebGLRenderer: "+w.message),w}function Qe(){nt=new Ey(O),nt.init(),oe=new l1(O,nt),Tt=new my(O,nt,e,oe),me=new a1(O,nt),Tt.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),N=O.createFramebuffer(),L=O.createFramebuffer(),B=O.createFramebuffer(),Ot=new Cy(O),Ve=new qb,Ye=new o1(O,nt,me,Ve,Tt,oe,Ot),C=new Ty(A),S=new I_(O),he=new fy(O,S),H=new Ay(O,S,Ot,he),re=new Iy(O,H,S,he,Ot),J=new Py(O,Tt,Ye),$=new gy(Ve),Q=new Xb(A,C,nt,Tt,he,$),ce=new d1(A,Ve),ge=new Zb,Z=new e1(nt),F=new dy(A,C,me,re,p,l),de=new r1(A,re,Tt),Oe=new f1(O,Ot,Tt,me),q=new py(O,nt,Ot),fe=new Ry(O,nt,Ot),Ot.programs=Q.programs,A.capabilities=Tt,A.extensions=nt,A.properties=Ve,A.renderLists=ge,A.shadowMap=de,A.state=me,A.info=Ot}_!==Ei&&(R=new Dy(_,t.width,t.height,o,s,r));let ae=new bd(A,O);this.xr=ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=nt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=nt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(w){w!==void 0&&(be=w,this.setSize(Ee,He,!1))},this.getSize=function(w){return w.set(Ee,He)},this.setSize=function(w,U,W=!0){if(ae.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=w,He=U,t.width=Math.floor(w*be),t.height=Math.floor(U*be),W===!0&&(t.style.width=w+"px",t.style.height=U+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Ee*be,He*be).floor()},this.setDrawingBufferSize=function(w,U,W){Ee=w,He=U,be=W,t.width=Math.floor(w*W),t.height=Math.floor(U*W),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(_===Ei){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ie)},this.getViewport=function(w){return w.copy(We)},this.setViewport=function(w,U,W,z){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,U,W,z),me.viewport(ie.copy(We).multiplyScalar(gt()).round())},this.getScissor=function(w){return w.copy(it)},this.setScissor=function(w,U,W,z){w.isVector4?it.set(w.x,w.y,w.z,w.w):it.set(w,U,W,z),me.scissor(Ae.copy(it).multiplyScalar(gt()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(w){me.setScissorTest(at=w)},this.setOpaqueSort=function(w){Ge=w},this.setTransparentSort=function(w){Pt=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,W=!0){let z=0;if(w){let G=!1;if(ne!==null){let _e=ne.texture.format;G=m.has(_e)}if(G){let _e=ne.texture.type,Ce=g.has(_e),pe=F.getClearColor(),we=F.getClearAlpha(),Ne=pe.r,$e=pe.g,ct=pe.b;Ce?(v[0]=Ne,v[1]=$e,v[2]=ct,v[3]=we,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=Ne,M[1]=$e,M[2]=ct,M[3]=we,O.clearBufferiv(O.COLOR,0,M))}else z|=O.COLOR_BUFFER_BIT}U&&(z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&O.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),F.dispose(),ge.dispose(),Z.dispose(),Ye.dispose(),Ve.dispose(),C.dispose(),re.dispose(),H.dispose(),he.dispose(),Oe.dispose(),Q.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",pf),ae.removeEventListener("sessionend",mf),ys.stop()};function ze(w){w.preventDefault(),La("WebGLRenderer: Context Lost."),P=!0}function je(){La("WebGLRenderer: Context Restored."),P=!1;let w=Ot.autoReset,U=de.enabled,W=de.autoUpdate,z=de.needsUpdate,G=de.type;Qe(),Ot.autoReset=w,de.enabled=U,de.autoUpdate=W,de.needsUpdate=z,de.type=G}function Me(w){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function yt(w){let U=w.target;U.removeEventListener("dispose",yt),$t(U)}function $t(w){Kn(w),Ve.remove(w)}function Kn(w){let U=Ve.get(w).programs;U!==void 0&&(U.forEach(function(W){Q.releaseProgram(W)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,W,z,G,_e){U===null&&(U=ot);let Ce=G.isMesh&&G.matrixWorld.determinantAffine()<0,pe=ng(w,U,W,z,G);me.setMaterial(z,Ce);let we=W.index,Ne=1;if(z.wireframe===!0){if(we=H.getWireframeAttribute(W),we===void 0)return;Ne=2}let $e=W.drawRange,ct=W.attributes.position,Ie=$e.start*Ne,ht=($e.start+$e.count)*Ne;_e!==null&&(Ie=Math.max(Ie,_e.start*Ne),ht=Math.min(ht,(_e.start+_e.count)*Ne)),we!==null?(Ie=Math.max(Ie,0),ht=Math.min(ht,we.count)):ct!=null&&(Ie=Math.max(Ie,0),ht=Math.min(ht,ct.count));let Gt=ht-Ie;if(Gt<0||Gt===1/0)return;he.setup(G,z,pe,W,we);let Ct,Et=q;if(we!==null&&(Ct=S.get(we),Et=fe,Et.setIndex(Ct)),G.isMesh)z.wireframe===!0?(me.setLineWidth(z.wireframeLinewidth*gt()),Et.setMode(O.LINES)):Et.setMode(O.TRIANGLES);else if(G.isLine){let li=z.linewidth;li===void 0&&(li=1),me.setLineWidth(li*gt()),G.isLineSegments?Et.setMode(O.LINES):G.isLineLoop?Et.setMode(O.LINE_LOOP):Et.setMode(O.LINE_STRIP)}else G.isPoints?Et.setMode(O.POINTS):G.isSprite&&Et.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))Et.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let li=G._multiDrawStarts,Le=G._multiDrawCounts,xi=G._multiDrawCount,xt=we?S.get(we).bytesPerElement:1,bs=Ve.get(z).currentProgram.getUniforms();for(let ci=0;ci<xi;ci++)bs.setValue(O,"_gl_DrawID",ci),Et.render(li[ci]/xt,Le[ci])}else if(G.isInstancedMesh)Et.renderInstances(Ie,Gt,G.count);else if(W.isInstancedBufferGeometry){let li=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Le=Math.min(W.instanceCount,li);Et.renderInstances(Ie,Gt,Le)}else Et.render(Ie,Gt)};function ff(w,U,W,z){I!==null&&w.isNodeMaterial&&I.setObject(z,w),le===!0&&$.setState(w,W,!1),w.transparent===!0&&w.side===Qt&&w.forceSinglePass===!1?(w.side=ri,w.needsUpdate=!0,fa(w,U,z),w.side=hs,w.needsUpdate=!0,fa(w,U,z),w.side=Qt):fa(w,U,z)}this.compile=function(w,U,W=null){W===null&&(W=w),I!==null&&I.renderStart(w,U,W),T=Z.get(W),T.init(U),y.push(T),W.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),w!==W&&w.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),I!==null&&I.updateLights(T.state.lightsArray),Re=this.localClippingEnabled,le=$.init(this.clippingPlanes,Re),le===!0&&$.setGlobalState(this.clippingPlanes,U),I!==null&&de.render(T.state.shadowsArray,W,U);let z=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let _e=G.material;if(_e)if(Array.isArray(_e))for(let Ce=0;Ce<_e.length;Ce++){let pe=_e[Ce];ff(pe,W,U,G),z.add(pe)}else ff(_e,W,U,G),z.add(_e)}),T=y.pop(),I!==null&&I.renderEnd(),z},this.compileAsync=function(w,U,W=null){let z=this.compile(w,U,W);return new Promise(G=>{function _e(){if(z.forEach(function(Ce){let we=Ve.get(Ce).currentProgram;(we===void 0||we.isReady())&&z.delete(Ce)}),z.size===0){G(w);return}setTimeout(_e,10)}nt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let $h=null;function tg(w){$h&&$h(w)}function pf(){ys.stop()}function mf(){ys.start()}let ys=new Tm;ys.setAnimationLoop(tg),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(w){$h=w,ae.setAnimationLoop(w),w===null?ys.stop():ys.start()},ae.addEventListener("sessionstart",pf),ae.addEventListener("sessionend",mf),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(w,U);let W=ae.enabled===!0&&ae.isPresenting===!0,z=R!==null&&(ne===null||W)&&R.begin(A,ne);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(U),U=ae.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,U,ne),T=Z.get(w,y.length),T.init(U),T.state.textureUnits=Ye.getTextureUnits(),y.push(T),ve.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ue.setFromArrayCamera(U):te.setFromProjectionMatrix(ve,Hi,U.reversedDepth),Re=this.localClippingEnabled,le=$.init(this.clippingPlanes,Re),E=ge.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ce=A.xr.getDepthSensingMesh();Ce!==null&&Jh(Ce,U,-1/0,A.sortObjects)}Jh(w,U,0,A.sortObjects),E.finish(),I!==null&&I.updateLights(T.state.lightsArray),A.sortObjects===!0&&E.sort(Ge,Pt),lt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,lt&&F.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),le===!0&&$.beginShadows();let G=T.state.shadowsArray;if(de.render(G,w,U),le===!0&&$.endShadows(),(z&&R.hasRenderPass())===!1){let Ce=E.opaque,pe=E.transmissive;if(T.setupLights(),U.isArrayCamera){let we=U.cameras;if(pe.length>0)for(let Ne=0,$e=we.length;Ne<$e;Ne++){let ct=we[Ne];_f(Ce,pe,w,ct)}lt&&F.render(w);for(let Ne=0,$e=we.length;Ne<$e;Ne++){let ct=we[Ne];gf(E,w,ct,ct.viewport)}}else pe.length>0&&_f(Ce,pe,w,U),lt&&F.render(w),gf(E,w,U)}ne!==null&&k===0&&(Ye.updateMultisampleRenderTarget(ne),Ye.updateRenderTargetMipmap(ne)),z&&R.end(A),w.isScene===!0&&w.onAfterRender(A,w,U),he.resetDefaultState(),X=-1,j=null,y.pop(),y.length>0?(T=y[y.length-1],Ye.setTextureUnits(T.state.textureUnits),le===!0&&$.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,I!==null&&I.renderEnd()};function Jh(w,U,W,z){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Ce=U.isArrayCamera?ue:te;if(!w.frustumCulled||w.intersectsFrustum(Ce)){z&&Fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ve);let pe=re.update(w),we=w.material;we.visible&&E.push(w,pe,we,W,Fe.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let Ce=U.isArrayCamera?ue:te;if(!w.frustumCulled||w.intersectsFrustum(Ce)){let pe=re.update(w),we=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Fe.copy(w.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Fe.copy(pe.boundingSphere.center)),Fe.applyMatrix4(w.matrixWorld).applyMatrix4(ve)),Array.isArray(we)){let Ne=pe.groups;for(let $e=0,ct=Ne.length;$e<ct;$e++){let Ie=Ne[$e],ht=we[Ie.materialIndex];ht&&ht.visible&&E.push(w,pe,ht,W,Fe.z,Ie,U)}}else we.visible&&E.push(w,pe,we,W,Fe.z,null,U)}}}let _e=w.children;for(let Ce=0,pe=_e.length;Ce<pe;Ce++)Jh(_e[Ce],U,W,z)}function gf(w,U,W,z){let{opaque:G,transmissive:_e,transparent:Ce}=w;T.setupLightsView(W),le===!0&&$.setGlobalState(A.clippingPlanes,W),z&&me.viewport(ie.copy(z)),G.length>0&&nl(G,U,W),_e.length>0&&nl(_e,U,W),Ce.length>0&&nl(Ce,U,W),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function _f(w,U,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Ie=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new zt(1,1,{generateMipmaps:!0,type:Ie?Xt:Ei,minFilter:Hn,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let _e=T.state.transmissionRenderTarget[z.id],Ce=z.viewport||ie;_e.setSize(Ce.z*A.transmissionResolutionScale,Ce.w*A.transmissionResolutionScale);let pe=A.getRenderTarget(),we=A.getActiveCubeFace(),Ne=A.getActiveMipmapLevel();A.setRenderTarget(_e),A.getClearColor(Y),xe=A.getClearAlpha(),xe<1&&A.setClearColor(16777215,.5),A.clear(),lt&&F.render(W);let $e=A.toneMapping;A.toneMapping=_n;let ct=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),le===!0&&$.setGlobalState(A.clippingPlanes,z),nl(w,W,z),Ye.updateMultisampleRenderTarget(_e),Ye.updateRenderTargetMipmap(_e),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ht=0,Gt=U.length;ht<Gt;ht++){let Ct=U[ht],{object:Et,geometry:li,material:Le,group:xi}=Ct;if(Le.side===Qt&&Et.layers.test(z.layers)){let xt=Le.side;Le.side=ri,Le.needsUpdate=!0,xf(Et,W,z,li,Le,xi),Le.side=xt,Le.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ye.updateMultisampleRenderTarget(_e),Ye.updateRenderTargetMipmap(_e))}A.setRenderTarget(pe,we,Ne),A.setClearColor(Y,xe),ct!==void 0&&(z.viewport=ct),A.toneMapping=$e}function nl(w,U,W){let z=U.isScene===!0?U.overrideMaterial:null;for(let G=0,_e=w.length;G<_e;G++){let Ce=w[G],{object:pe,geometry:we,group:Ne}=Ce,$e=Ce.material;$e.allowOverride===!0&&z!==null&&($e=z),pe.layers.test(W.layers)&&xf(pe,U,W,we,$e,Ne)}}function xf(w,U,W,z,G,_e){I!==null&&G.isNodeMaterial&&I.setObject(w,G),w.onBeforeRender(A,U,W,z,G,_e),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(A,U,W,z,w,_e),G.transparent===!0&&G.side===Qt&&G.forceSinglePass===!1?(G.side=ri,G.needsUpdate=!0,A.renderBufferDirect(W,U,z,G,w,_e),G.side=hs,G.needsUpdate=!0,A.renderBufferDirect(W,U,z,G,w,_e),G.side=Qt):A.renderBufferDirect(W,U,z,G,w,_e),w.onAfterRender(A,U,W,z,G,_e)}function vf(w){let U=0;for(let W of w)W.texture!==null&&U++;return U}function fa(w,U,W){U.isScene!==!0&&(U=ot);let z=Ve.get(w),G=T.state.lights,_e=T.state.shadowsArray,Ce=G.state.version,pe=Q.getParameters(w,G.state,_e,U,W,T.state.lightProbeGridArray),we=Q.getProgramCacheKey(pe),Ne=z.programs;z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let $e=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;z.envMap=C.get(w.envMap||z.environment,$e),z.envMapRotation=z.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Ne===void 0&&(w.addEventListener("dispose",yt),Ne=new Map,z.programs=Ne,z.programVariants=new Map);let ct=Ne.get(we);if(ct!==void 0){if(z.currentProgram===ct&&z.lightsStateVersion===Ce)return bf(w,pe),ct}else pe.uniforms=Q.getUniforms(w),I!==null&&w.isNodeMaterial&&I.build(w,W,pe),w.onBeforeCompile(pe,A),ct=Q.acquireProgram(pe,we),Ne.set(we,ct),z.uniforms=pe.uniforms;let Ie=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=$.uniform),bf(w,pe),z.needsLights=rg(w),z.lightsStateVersion=Ce,z.needsLights&&(Ie.ambientLightColor.value=G.state.ambient,Ie.lightProbe.value=G.state.probe,Ie.sunLights.value=G.state.sun,Ie.sunLightShadows.value=G.state.sunShadow,Ie.directionalLights.value=G.state.directional,Ie.directionalLightShadows.value=G.state.directionalShadow,Ie.spotLights.value=G.state.spot,Ie.spotLightShadows.value=G.state.spotShadow,Ie.rectAreaLights.value=G.state.rectArea,Ie.ltc_1.value=G.state.rectAreaLTC1,Ie.ltc_2.value=G.state.rectAreaLTC2,Ie.pointLights.value=G.state.point,Ie.pointLightShadows.value=G.state.pointShadow,Ie.hemisphereLights.value=G.state.hemi,Ie.sunShadowMatrix.value=G.state.sunShadowMatrix,Ie.sunShadowCascade.value=G.state.sunShadowCascade,Ie.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ie.spotLightMatrix.value=G.state.spotLightMatrix,Ie.spotLightMap.value=G.state.spotLightMap,Ie.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=vf(T.state.lightProbeGridArray),z.currentProgram=ct,z.uniformsList=null,ct}function ig(w,U,W,z,G){let _e=Ve.get(w),Ce=_e.currentProgram.id+","+z+","+G,pe=_e.programVariants.get(Ce);return pe===void 0?(pe=fa(w,U,W),_e.programVariants.set(Ce,pe)):(_e.currentProgram=pe,_e.uniformsList=null,_e.outputColorSpace=z,_e.toneMapping=G),pe}function yf(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Vr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function bf(w,U){let W=Ve.get(w);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function ng(w,U,W,z,G){U.isScene!==!0&&(U=ot),Ye.resetTextureUnits();let _e=U.fog,Ce=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,pe=ne===null?A.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:st.workingColorSpace,we=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ne=C.get(z.envMap||Ce,we),$e=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ct=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ie=!!W.morphAttributes.position,ht=!!W.morphAttributes.normal,Gt=!!W.morphAttributes.color,Ct=_n;z.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ct=A.toneMapping);let Et=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,li=Et!==void 0?Et.length:0,Le=Ve.get(z),xi=T.state.lights;if(le===!0&&(Re===!0||w!==j)){let Nt=w===j&&z.id===X;$.setState(z,w,Nt)}let xt=!1,bs=!1;z.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==xi.state.version||G.isBatchedMesh&&Le.batching===!1||!G.isBatchedMesh&&Le.batching===!0||G.isBatchedMesh&&Le.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Le.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Le.instancing===!1||!G.isInstancedMesh&&Le.instancing===!0||G.isSkinnedMesh&&Le.skinning===!1||!G.isSkinnedMesh&&Le.skinning===!0||G.isInstancedMesh&&Le.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Le.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Le.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Le.instancingMorph===!1&&G.morphTexture!==null||Le.envMap!==Ne||z.fog===!0&&Le.fog!==_e||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==$.numPlanes||Le.numIntersection!==$.numIntersection)||Le.vertexAlphas!==$e||Le.vertexTangents!==ct||Le.morphTargets!==Ie||Le.morphNormals!==ht||Le.morphColors!==Gt||Le.morphTargetsCount!==li||Le.numLightProbeGrids!==vf(T.state.lightProbeGridArray)?xt=!0:(Le.outputColorSpace!==pe||Le.toneMapping!==Ct)&&(bs=!0):(xt=!0,Le.__version=z.version);let ci=Le.currentProgram;(xt===!0||bs===!0)&&(ci=bs===!0?ig(z,U,G,pe,Ct):fa(z,U,G),I&&z.isNodeMaterial&&I.onUpdateProgram(z,ci,Le));let sl=!1,jn=!1,Ms=!1,pt=ci.getUniforms(),ii=Le.uniforms;if(me.useProgram(ci.program)&&(sl=!0,jn=!0,Ms=!0),z.id!==X&&(X=z.id,jn=!0),sl||j!==w){me.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),pt.setValue(O,"projectionMatrix",w.projectionMatrix),pt.setValue(O,"viewMatrix",w.matrixWorldInverse);let Jt=pt.map.cameraPosition;Jt!==void 0&&Jt.setValue(O,Ke.setFromMatrixPosition(w.matrixWorld)),Tt.logarithmicDepthBuffer&&pt.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&pt.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,jn=!0,Ms=!0)}if(Le.needsLights&&(xi.state.sunShadowMap.length>0&&pt.setValue(O,"sunShadowMap",xi.state.sunShadowMap,Ye),xi.state.directionalShadowMap.length>0&&pt.setValue(O,"directionalShadowMap",xi.state.directionalShadowMap,Ye),xi.state.spotShadowMap.length>0&&pt.setValue(O,"spotShadowMap",xi.state.spotShadowMap,Ye),xi.state.pointShadowMap.length>0&&pt.setValue(O,"pointShadowMap",xi.state.pointShadowMap,Ye)),G.isSkinnedMesh){pt.setOptional(O,G,"bindMatrix"),pt.setOptional(O,G,"bindMatrixInverse");let Nt=G.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),pt.setValue(O,"boneTexture",Nt.boneTexture,Ye))}G.isBatchedMesh&&(pt.setOptional(O,G,"batchingTexture"),pt.setValue(O,"batchingTexture",G._matricesTexture,Ye),pt.setOptional(O,G,"batchingIdTexture"),pt.setValue(O,"batchingIdTexture",G._indirectTexture,Ye),pt.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&pt.setValue(O,"batchingColorTexture",G._colorsTexture,Ye));let Yi=W.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&J.update(G,W,ci),(jn||Le.receiveShadow!==G.receiveShadow)&&(Le.receiveShadow=G.receiveShadow,pt.setValue(O,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(ii.envMapIntensity.value=U.environmentIntensity),ii.dfgLUT!==void 0&&(ii.dfgLUT.value=m1()),jn){if(pt.setValue(O,"toneMappingExposure",A.toneMappingExposure),Le.needsLights&&sg(ii,Ms),_e&&z.fog===!0&&ce.refreshFogUniforms(ii,_e),ce.refreshMaterialUniforms(ii,z,be,He,T.state.transmissionRenderTarget[w.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Nt=b,Jt=0;for(let An of T.state.lightProbeGridArray)An.texture!==null&&(Nt.textures[Jt]=An.texture,Nt.min[Jt]=An.boundingBox.min,Nt.max[Jt]=An.boundingBox.max,Nt.resolution[Jt]=An.resolution,Jt++);for(let An in Nt)Nt[An].length=Jt;ii.probesSH.value=Nt.textures,ii.probesMin.value=Nt.min,ii.probesMax.value=Nt.max,ii.probesResolution.value=Nt.resolution}Vr.upload(O,yf(Le),ii,Ye)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Vr.upload(O,yf(Le),ii,Ye),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&pt.setValue(O,"center",G.center),pt.setValue(O,"modelViewMatrix",G.modelViewMatrix),pt.setValue(O,"normalMatrix",G.normalMatrix),pt.setValue(O,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Nt=z.uniformsGroups;for(let Jt=0,An=Nt.length;Jt<An;Jt++){let Sf=Nt[Jt];Oe.update(Sf,ci),Oe.bind(Sf,ci)}}return ci}function sg(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function rg(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(w,U,W){let z=Ve.get(w);z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ve.get(w.texture).__webglTexture=U,Ve.get(w.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let W=Ve.get(w);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,W=0){ne=w,V=U,k=W;let z=null,G=!1,_e=!1;if(w){let pe=Ve.get(w);if(pe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(O.FRAMEBUFFER,pe.__webglFramebuffer),ie.copy(w.viewport),Ae.copy(w.scissor),ke=w.scissorTest,me.viewport(ie),me.scissor(Ae),me.setScissorTest(ke),X=-1;return}else if(pe.__webglFramebuffer===void 0)Ye.setupRenderTarget(w);else if(pe.__hasExternalTextures)Ye.rebindTextures(w,Ve.get(w.texture).__webglTexture,Ve.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let $e=w.depthTexture;if(pe.__boundDepthTexture!==$e){if($e!==null&&Ve.has($e)&&(w.width!==$e.image.width||w.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(w)}}let we=w.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(_e=!0);let Ne=Ve.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?z=Ne[U][W]:z=Ne[U],G=!0):w.samples>0&&Ye.useMultisampledRTT(w)===!1?z=Ve.get(w).__webglMultisampledFramebuffer:Array.isArray(Ne)?z=Ne[W]:z=Ne,ie.copy(w.viewport),Ae.copy(w.scissor),ke=w.scissorTest}else ie.copy(We).multiplyScalar(be).floor(),Ae.copy(it).multiplyScalar(be).floor(),ke=at;if(W!==0&&(z=N),me.bindFramebuffer(O.FRAMEBUFFER,z)&&me.drawBuffers(w,z),me.viewport(ie),me.scissor(Ae),me.setScissorTest(ke),G){let pe=Ve.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,pe.__webglTexture,W)}else if(_e){let pe=U;for(let we=0;we<w.textures.length;we++){let Ne=Ve.get(w.textures[we]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+we,Ne.__webglTexture,W,pe)}}else if(w!==null&&W!==0){let pe=Ve.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pe.__webglTexture,W)}X=-1};function Mf(w){let U=Ve.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=Tt.textureFormatReadable(w.format),U.__typeReadable=Tt.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,W,z,G,_e,Ce,pe=0){if(!(w&&w.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce],Array.isArray(we)&&(we=we[0])),we){me.bindFramebuffer(O.FRAMEBUFFER,we);try{let Ne=w.textures[pe],$e=Ne.format,ct=Ne.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pe);let Ie=Mf(Ne);if(Ie.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-z&&W>=0&&W<=w.height-G&&O.readPixels(U,W,z,G,oe.convert($e),oe.convert(ct),_e)}finally{let Ne=ne!==null?Ve.get(ne).__webglFramebuffer:null;me.bindFramebuffer(O.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(w,U,W,z,G,_e,Ce,pe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce],Array.isArray(we)&&(we=we[0])),we)if(U>=0&&U<=w.width-z&&W>=0&&W<=w.height-G){me.bindFramebuffer(O.FRAMEBUFFER,we);let Ne=w.textures[pe],$e=Ne.format,ct=Ne.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+pe);let Ie=Mf(Ne);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ht),O.bufferData(O.PIXEL_PACK_BUFFER,_e.byteLength,O.STREAM_READ),O.readPixels(U,W,z,G,oe.convert($e),oe.convert(ct),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Gt=ne!==null?Ve.get(ne).__webglFramebuffer:null;me.bindFramebuffer(O.FRAMEBUFFER,Gt);let Ct=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Zp(O,Ct,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ht),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_e),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ht),O.deleteSync(Ct),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,W=0){let z=Math.pow(2,-W),G=Math.floor(w.image.width*z),_e=Math.floor(w.image.height*z),Ce=U!==null?U.x:0,pe=U!==null?U.y:0;Ye.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,Ce,pe,G,_e),me.unbindTexture()},this.copyTextureToTexture=function(w,U,W=null,z=null,G=0,_e=0){let Ce,pe,we,Ne,$e,ct,Ie,ht,Gt,Ct=w.isCompressedTexture?w.mipmaps[_e]:w.image;if(W!==null)Ce=W.max.x-W.min.x,pe=W.max.y-W.min.y,we=W.isBox3?W.max.z-W.min.z:1,Ne=W.min.x,$e=W.min.y,ct=W.isBox3?W.min.z:0;else{let pt=Math.pow(2,-G);Ce=Math.floor(Ct.width*pt),pe=Math.floor(Ct.height*pt),w.isDataArrayTexture?we=Ct.depth:w.isData3DTexture?we=Math.floor(Ct.depth*pt):we=1,Ne=0,$e=0,ct=0}z!==null?(Ie=z.x,ht=z.y,Gt=z.z):(Ie=0,ht=0,Gt=0);let Et=oe.convert(U.format),li=oe.convert(U.type),Le;U.isData3DTexture?(Ye.setTexture3D(U,0),Le=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ye.setTexture2DArray(U,0),Le=O.TEXTURE_2D_ARRAY):(Ye.setTexture2D(U,0),Le=O.TEXTURE_2D),me.activeTexture(O.TEXTURE0),me.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),me.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),me.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let xi=me.getParameter(O.UNPACK_ROW_LENGTH),xt=me.getParameter(O.UNPACK_IMAGE_HEIGHT),bs=me.getParameter(O.UNPACK_SKIP_PIXELS),ci=me.getParameter(O.UNPACK_SKIP_ROWS),sl=me.getParameter(O.UNPACK_SKIP_IMAGES);me.pixelStorei(O.UNPACK_ROW_LENGTH,Ct.width),me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ct.height),me.pixelStorei(O.UNPACK_SKIP_PIXELS,Ne),me.pixelStorei(O.UNPACK_SKIP_ROWS,$e),me.pixelStorei(O.UNPACK_SKIP_IMAGES,ct);let jn=w.isDataArrayTexture||w.isData3DTexture,Ms=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let pt=Ve.get(w),ii=Ve.get(U),Yi=Ve.get(pt.__renderTarget),Nt=Ve.get(ii.__renderTarget);me.bindFramebuffer(O.READ_FRAMEBUFFER,Yi.__webglFramebuffer),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Jt=0;Jt<we;Jt++)jn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ve.get(w).__webglTexture,G,ct+Jt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ve.get(U).__webglTexture,_e,Gt+Jt)),O.blitFramebuffer(Ne,$e,Ne+Ce,$e+pe,Ie,ht,Ie+Ce,ht+pe,O.DEPTH_BUFFER_BIT,O.NEAREST);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||Ve.has(w)){let pt=Ve.get(w),ii=Ve.get(U);me.bindFramebuffer(O.READ_FRAMEBUFFER,L),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let Yi=0;Yi<we;Yi++)jn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pt.__webglTexture,G,ct+Yi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pt.__webglTexture,G),Ms?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ii.__webglTexture,_e,Gt+Yi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ii.__webglTexture,_e),G!==0?O.blitFramebuffer(Ne,$e,Ne+Ce,$e+pe,Ie,ht,Ie+Ce,ht+pe,O.COLOR_BUFFER_BIT,O.NEAREST):Ms?O.copyTexSubImage3D(Le,_e,Ie,ht,Gt+Yi,Ne,$e,Ce,pe):O.copyTexSubImage2D(Le,_e,Ie,ht,Ne,$e,Ce,pe);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ms?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Le,_e,Ie,ht,Gt,Ce,pe,we,Et,li,Ct.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Le,_e,Ie,ht,Gt,Ce,pe,we,Et,Ct.data):O.texSubImage3D(Le,_e,Ie,ht,Gt,Ce,pe,we,Et,li,Ct):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_e,Ie,ht,Ce,pe,Et,li,Ct.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_e,Ie,ht,Ct.width,Ct.height,Et,Ct.data):O.texSubImage2D(O.TEXTURE_2D,_e,Ie,ht,Ce,pe,Et,li,Ct);me.pixelStorei(O.UNPACK_ROW_LENGTH,xi),me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xt),me.pixelStorei(O.UNPACK_SKIP_PIXELS,bs),me.pixelStorei(O.UNPACK_SKIP_ROWS,ci),me.pixelStorei(O.UNPACK_SKIP_IMAGES,sl),_e===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Le),me.unbindTexture()},this.initRenderTarget=function(w){Ve.get(w).__webglFramebuffer===void 0&&Ye.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ye.setTextureCube(w,0):w.isData3DTexture?Ye.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ye.setTexture2DArray(w,0):Ye.setTexture2D(w,0),me.unbindTexture()},this.resetState=function(){V=0,k=0,ne=null,me.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Po=["\u661F\u91CE","\u5317\u4EAC","\u4E0A\u6D77","\u5357\u4EAC","\u676D\u5DDE","\u6DF1\u5733","\u9999\u6E2F"];function Um(n){let e=document.createElement("canvas");e.width=3072,e.height=1024;let t=e.getContext("2d",{willReadFrequently:!0}),i="#1b1837",s="#ffcc84",r="#94d7ff",a="#fc9aae",o;function l(){return o=o*16807%2147483647,o/2147483647}function c(y,R=s,A=1.5,P){let I=new Path2D(y);P&&(t.fillStyle=P,t.fill(I)),t.strokeStyle=R,t.lineWidth=A,t.stroke(I)}function h(y,R,A,P=s){t.fillStyle=P,t.beginPath(),t.arc(y,R,A,0,7),t.fill()}function u(y,R,A,P){let I=t.createRadialGradient(y,R,0,y,R,A);I.addColorStop(0,P),I.addColorStop(1,P+"00"),h(y,R,A,I)}function d(y,R,A,P,I=0){c(`M${y} 0v${-A}l${R} ${-I}V0`,P,1.5,i);for(let N=8;N<A;N+=8)for(let L=4;L<R-2;L+=6)l()>.45&&(t.fillStyle=l()>.65?s:P,t.fillRect(y+L,-N,2,3))}function f(y,R,A,P){t.save(),t.translate(y,0);for(let I=0;I<R;I++){let N=A*(1-I*.11),L=N*.6;t.fillStyle="#541f39",t.fillRect(-L,-P,L*2,P);for(let B=-4;B<=4;B++)t.fillStyle=s,t.fillRect(B*L/5,-P+3,L*.09,P*.56);t.translate(0,-P),c(`M${-N} -11 Q${-L} 4 0 ${-P*.76} Q${L} 4 ${N} -11 L${L} 3 H${-L}Z`,s,3,i);for(let B of[-1,1])h(N*B,-10,3),u(N*B,-10,6,s)}c("M0 -10V-52",s,3),h(0,-51,4),t.restore()}function p(){for(let y=0;y<5;y++){let R=y*100-250,A=26*(2-Math.abs(y-2));c(`M${R} 0q50 ${-50-A} 100 0`,s,5)}c("M-280 -20 Q0 -110 280 -20",s,4);for(let y=-12;y<=12;y++)h(y*22,-70+y*y*.28,2.5)}function _(){function y(R){return-76+35*Math.cos(.019*R)+17*Math.sin(.039*R)}for(let R=-330;R<330;R+=5){let A=y(R);c(`M${R} ${A}l5 ${y(R+5)-A}v27l-5 ${A-y(R+5)}Z`,i,1,"#563653"),h(R,A,1.8),h(R,A+24,1.4),R%10===0&&c(`M${R} ${A}v-6h4v5`,s,2)}for(let R of[-184,0,154]){t.save(),t.translate(R,y(R)+25),c("M-38 0L-29 -72H29L38 0Z",s,2,i);for(let A=-1;A<=1;A++)c(`M${A*17-4} -39v-13q4 -9 8 0v13Z`,s,2,"#ffd794");t.translate(0,-70),f(0,1,48,25),t.restore()}}function m(){for(let y=0;y<23;y++){let R=188-y*5;c(`M${-R} ${-y*4}h${R*2}`,y%4===0?s:"#856474",2)}t.save(),t.translate(0,-92),c("M-88 0V-58H88V0Z",s,2,"#3f304d");for(let y of[-40,0,40])c(`M${y-11} 0v-31q11 -24 22 0v31Z`,s,2,"#b8725d");c("M-117 -66 Q-89 -54 -70 -102 H70 Q89 -54 117 -66L84 -55H-84Z",s,3,"#29477a");for(let y=-9;y<=9;y++)c(`M${7*y} -100L${10*y} -61`,r,.9);t.restore()}function g(){for(let[y,R]of[[-112,.72],[100,.8],[0,1.13]]){t.save(),t.translate(y,0),t.scale(R,R),c("M-34 0H34L25 -10H-25Z M-22 -10Q-44 -40 -13 -60H13Q44 -40 22 -10Z",s,2,i);for(let A of[-17,0,17])h(A,-33,5),u(A,-33,11,s);c("M-30 -60Q0 -64 0 -90Q0 -64 30 -60Z",s,2,i),h(0,-92,5),t.restore()}}function v(){c("M-61 0 Q-96 -104 -33 -256 L21 -273 Q60 -152 38 0Z",r,2,i);for(let y=0;y<46;y++){let R=y*5.7,A=-61-.22*R+.00125*R*R;c(`M${A} ${-R}q40 ${-y*.45} ${98-y*.94} ${-y*.33}`,y%4?r:s,1.5)}d(72,44,177,r,30),c("M78 -168l32 -22 -4 23Z",r,2,i)}function M(y,R,A){if(A===0){if([2,5,6].includes(y))for(let I=-550;I<550;I+=33)d(I,24+l()*15,18+l()*l()*105,[a,s,r][Math.floor(l()*3)]);else for(let I=0;I<3;I++){t.beginPath(),t.moveTo(-650,0);for(let N=-650;N<650;N+=8)t.lineTo(N,-80+I*24+26*Math.sin(N*.014+I)+10*Math.sin(N*.041)+6*l());t.lineTo(650,0),t.fillStyle=["#58508399","#383364bf",i][I],t.fill()}return}if(A===1){if(y===1&&(R?_():(f(0,3,127,53),c("M-145 0H145M-130 -10H130",s,6))),y===2)if(R)v();else{c("M-60 0L0 -191L60 0 M0 0V-302",a,6);for(let[P,I]of[[-76,43],[-193,29],[-248,11]]){h(0,P,I,a),h(0,P,I-3,i);for(let N=-.7;N<1;N+=.34)c(`M${-I*Math.sqrt(1-N*N)} ${P+I*N}h${2*I*Math.sqrt(1-N*N)}`,a,3);u(0,P,.85*I,a)}d(98,52,171,r,16)}if(y===3&&(R?m():(f(0,7,66,30),f(-137,1,84,32),f(135,1,75,32))),y===4&&(R?g():(f(-38,5,76,36),u(112,-177,85,"#ffeaba"),h(112,-177,34,"#fff3d5"))),y===5)if(R){c("M-95 0Q-49 -146 0 -230 Q6 -113 90 0",r,3,i);for(let P=0;P<10;P++)c(`M0 -226L${P*15-67} 0`,r)}else{c("M-57 0L-23 -246L0 -317L23 -246L57 0",s,3,i);for(let P=10;P<245;P+=7)c(`M${-52+P*.13} ${-P}h${104-P*.26}`,"#956565",1.3);for(let P=-3;P<=3;P++)c(`M${P*15} 0L${P*6} -244L0 -310`,s,2)}if(y===6)if(R)d(-56,96,185,r,79),c("M-56 -185L40 -105L-56 -20M40 -260L-56 -185L40 -105V-300M-56 -185V-267",r,3);else{t.translate(0,-24),c("M-106 0H106L62 25H-63Z",s,3,i);for(let[P,I]of[[-54,143],[6,211],[65,115]]){c(`M${P} 0v${-I}q-84 61 -52 ${I-15}Z`,a,2,"#b42d4a");for(let N=1;N<6;N++)c(`M${P} ${-N*I/6}l-48 9`,s,1)}t.translate(0,24)}return}for(let P=0;P<210;P++){let I=l()*1100-550,N=-l()*14;h(I,N,.8+l()*1.6),l()>.7&&u(I,N,6,s)}}function b(y){o=y*975;let R=[],A=[],P=[];for(let B=0;B<3;B++){t.clearRect(0,0,3072,1024);for(let k of[!1,!0])t.save(),t.translate(k?2304:768,754),M(y,k,B),t.restore();let V=t.getImageData(0,400,3072,380).data;for(let k=0;k<V.length;k+=4){if(!V[k+3])continue;let ne=V[k]/255,X=V[k+1]/255,j=V[k+2]/255,ie=Math.max(ne,X,j)>.53;if(l()>(ie?[.29,.55,.47][B]:[.022,.145,.05][B])*V[k+3]/255)continue;let Ae=k/4%3072>1536?1:-1,ke=k/4%3072-(Ae===1?2304:768),Y=354-Math.floor(k/12288),xe=B===0?36+6*Math.cos(ke*.044):B===1?23+l()*2:17+l()*2;R.push(ke+l()-.5,Y+l()-.5,xe);let Ee=ie?.55+.85*l():.76;A.push(Ee*ne,Ee*X,Ee*j),P.push(Ae,l(),l(),ie?1:0)}}let I=new ut;for(let[B,V,k]of[["position",R,3],["pigment",A,3],["seed",P,4]])I.setAttribute(B,new Be(V,k));let N={time:{value:0},flight:{value:0},aspect:{value:1},size:{value:1},theme:{value:0}},L=[0,1].map(B=>{let V=new dt({uniforms:{...N,mirror:{value:B}},transparent:!0,depthWrite:!1,blending:Si,vertexShader:`
        attribute vec3 pigment;
        attribute vec4 seed;
        uniform float time,flight,aspect,size,mirror,theme;
        varying vec3 light;
        varying float glint;
        void main(){
          float nearLayer=1.-smoothstep(16.,29.,position.z);
          float hero=1.-smoothstep(1.,4.,abs(position.z-24.));
          float mobile=1.-smoothstep(.65,1.25,aspect);
          float t=time*.52+seed.y*20.;
          float f=smoothstep(.24*seed.z,.72+.28*seed.z,flight);
          float side=seed.x;
          float scale=mix(.00152,.00086,mobile)*mix(.71,1.,nearLayer);
          float base=-.46-.04*nearLayer;
          float x=side*mix(.62,.77,mobile)+position.x*scale/aspect;
          float parallax=(cameraPosition.x*.00095)*(nearLayer+.22);
          x+=parallax;
          float h=position.y*scale;

          float y=base+h;
          float a=seed.y*6.283+f*3.;
          x+=f*(.32*cos(a)+.09*sin(t))/aspect;
          y+=f*(.18+.4*seed.z+.23*sin(a)+.07*sin(t));
          float depth=position.z-f*8.*seed.z;
          float wave=sin(125.*h+2.*time+6.*x)+.5*cos(374.*h-time*1.8);
          if(mirror>.5){
            x+=(.003+.016*abs(h))*(wave+seed.y-.5)/aspect;
            y=base-h*.74+(.005+.046*abs(h))*(seed.z-.5)-.15*f;
          }
          vec3 view=vec3(x/projectionMatrix[0][0],y/projectionMatrix[1][1],-1.)*depth;
          gl_Position=projectionMatrix*vec4(view,1.);
          float spark=pow(max(0.,cos(t*2.6)),14.)*step(.91,seed.z);
          glint=seed.w*spark;
          float dotSize=(1.15+seed.y*1.35+hero*.55+glint*4.)*mix(.78,1.,nearLayer);
          gl_PointSize=clamp(size*dotSize*(1.+f*.54+mirror*.6),1.,15.);
          vec3 hue=theme<.5?vec3(1.,.49,.77):theme<1.5?vec3(1.,.71,.32):theme<2.5?vec3(.32,.65,1.):vec3(.48,.86,.67);
          vec3 col=mix(pigment,pigment.rbg*hue,.32);
          float power=(.54+.26*hero+.22*nearLayer)*(.78+.22*sin(t*2.));
          power*=1.-mobile*.68;
          if(hero>.5)col=pow(col,vec3(1.55));
          if(nearLayer>.95)col*=vec3(1.75,1.13,.75);
          light=col*power*(.36+.64*seed.w)*(1.-smoothstep(.22,1.,f));
          light*=smoothstep(.20,.35,abs(x));
          if(mirror>.5)light*=.43*(.54+.45*sin(h*275.+time*2.))*(1.-smoothstep(.0,.48,h))*(1.-f);
        }`,fragmentShader:`
        varying vec3 light;
        varying float glint;
        uniform float mirror;
        void main(){
          vec2 q=abs(gl_PointCoord-.5)*2.;
          q.y*=1.+mirror*1.4;
          float r=dot(q,q);
          float core=exp(-r*5.)+.12*exp(-r*2.);
          gl_FragColor=vec4(light*(core+.3*glint*exp(-min(q.x,q.y)*38.-r*3.)),1.);
        }`}),k=new bi(I,V);return k.frustumCulled=!1,k.renderOrder=-9.5,n.scene.add(k),k});return{id:y,u:N,level:1,dispose(){for(let B of L)n.scene.remove(B),B.material.dispose();I.dispose()}}}let E=new Map,T=0;function x(y,R){let A=Math.max(0,R-T);T=R,y&&!E.has(y)&&E.set(y,b(y));for(let[P,I]of E){let N=P!==y;if(I.level=n.reducedMotion?Number(N):ei.clamp(I.level+A*(N?.92:-.57),0,1),N&&I.level===1){I.dispose(),E.delete(P);continue}let L=I.u;L.time.value=n.reducedMotion?0:R,L.flight.value=I.level,L.aspect.value=n.camera.aspect,L.size.value=Math.min(1.8,Math.max(.82,n.height*n.dpr/930)),L.theme.value=n.theme||0}}return{update:x}}function g1(n,e,t){let i=document.createElement("canvas"),s=i.getContext("2d",{willReadFrequently:!0}),r='bold 144px "Songti SC",serif';s.font=r;let a=[""];for(let u of n)s.measureText(a.at(-1)+u).width>1210&&a.push(""),a[a.length-1]+=u;i.width=Math.ceil(Math.max(...a.map(u=>s.measureText(u).width)))+36,i.height=a.length*176+16,s.font=r,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#d26694",a.forEach((u,d)=>s.fillText(u,i.width/2,96+d*176));let o=s.getImageData(0,0,i.width,i.height).data,l=[];for(let u=0;u<i.height;u+=4)for(let d=0;d<i.width;d+=4){if(o[4*(u*i.width+d)+3]<85)continue;let f=["#ffe6cd","#ffaccb","#fff6ee","#ffcfdb"][Math.floor(Math.random()*4)];l.push({x:d,y:u,color:f,a:Math.random()*Math.PI,delay:Math.random()*.35})}let c=performance.now();function h(u){let d=t?1:Math.min(1,(u-c)/1050);s.clearRect(0,0,i.width,i.height);for(let{x:f,y:p,color:_,a:m,delay:g}of l){let v=(1-Math.max(0,(d-g)/(1-g)))**3;s.fillStyle=_,s.beginPath(),s.ellipse(f+v*120*Math.cos(m*4),p+v*80*Math.sin(m*4),2.3,4.5,m+v*5,0,Math.PI*2),s.fill()}d<1&&i.isConnected&&requestAnimationFrame(h)}requestAnimationFrame(h),i.setAttribute("aria-label",n),e.append(i)}async function Om(n,e){let t=document.createElement("section");t.className="first-note";let i=document.createElement("article");t.append(i),g1(n.to,i,e);let s=document.createElement("p");s.textContent=n.msg;let r=document.createElement("small");r.textContent=n.from?"\u2014 "+n.from:"";let a=document.createElement("button");a.textContent="\u8BA9\u82B1\u5F00\u6210\u6811  \u2727",i.append(s,r,a),document.body.append(t),a.focus({preventScroll:!0}),await new Promise(o=>{let l=setTimeout(o,Math.max(4900,1e3+n.msg.length*330));a.onclick=()=>{clearTimeout(l),o()},t.onfocusin=()=>clearTimeout(l),t.onscroll=()=>clearTimeout(l)}),e||await t.animate([{opacity:1},{opacity:0}],{duration:420}).finished,t.remove()}function km(){if(typeof window>"u"||typeof window.fetch!="function")return;let n=window.fetch.bind(window);window.fetch=(e,t)=>{try{let i=typeof e=="string"?e:e instanceof URL?e.href:e?.url;if(i){let s=new URL(i,document.baseURI);if((s.protocol==="http:"||s.protocol==="https:")&&s.origin!==window.location.origin)return Promise.resolve(new Response(new Uint8Array(0),{status:200,headers:{"Content-Type":"application/octet-stream"}}))}}catch{}return n(e,t)}}var _1="pinkmas.progress.v1.",x1="pinkmas.wish.v1.",Bm="pinkmas.gesture.sensitivity.v1",v1=new Set(on.map(n=>n.id));function lh(){return{found:{},balls:Array(7).fill(!1),gifts:[!1,!1,!1]}}function Md(n){let e=lh();if(!n||typeof n!="object")return e;if(n.found&&typeof n.found=="object")for(let t of Object.keys(n.found))v1.has(t)&&n.found[t]===!0&&(e.found[t]=!0);return Array.isArray(n.balls)&&(e.balls=e.balls.map((t,i)=>n.balls[i]===!0)),Array.isArray(n.gifts)&&(e.gifts=e.gifts.map((t,i)=>n.gifts[i]===!0)),e}function Sd(n){try{return globalThis.localStorage?.getItem(n)??null}catch{return null}}function wd(n,e){try{return globalThis.localStorage?.setItem(n,e),!0}catch{return!1}}function Td(n){try{globalThis.localStorage?.removeItem(n)}catch{}}var ch=class{constructor(e){this.recipient=Ef(e),this.progressKey=_1+this.recipient,this.wishKey=x1+this.recipient,this.memoryProgress=this.readProgress()}readProgress(){let e=Sd(this.progressKey);if(!e)return lh();try{return Md(JSON.parse(e))}catch{return lh()}}loadProgress(){return this.memoryProgress=this.readProgress(),this.cloneProgress()}saveProgress(e){this.memoryProgress=Md(e),wd(this.progressKey,JSON.stringify(this.memoryProgress))}cloneProgress(){return Md(JSON.parse(JSON.stringify(this.memoryProgress)))}countFound(e=this.memoryProgress){let t=0;for(let i of on)e.found[i.id]&&(t+=1);return t}loadWish(){let e=Sd(this.wishKey);return e?ir(e,tr.msg):""}saveWish(e){let t=ir(e,tr.msg);return t?wd(this.wishKey,t):Td(this.wishKey),t}resetRecipient(){return this.memoryProgress=lh(),Td(this.progressKey),Td(this.wishKey),this.cloneProgress()}getSensitivity(){let e=Number(Sd(Bm));return e===1||e===2||e===3?e:2}setSensitivity(e){let t=e===1||e===2||e===3?e:2;return wd(Bm,String(t)),t}};function zm(n){let e=new ji;e.absarc(0,0,.106,.86,Math.PI*2-.86,!1),e.quadraticCurveTo(-.108,0,.069,.08);let t=new ji;for(let l=0;l<16;l++){let c=l*Math.PI/8,h=l%2?.024:l%4?.068:.112;t[l?"lineTo":"moveTo"](Math.cos(c)*h,Math.sin(c)*h)}t.closePath();let i=[e,t].map(l=>new Ds(l,{depth:.018,bevelSegments:2,bevelSize:.005,bevelThickness:.008})),s=new Ni(.003,.003,.16,5),r=new as(.037),a=new Bt({color:"#e4fcff",metalness:.55,roughness:.16,envMapIntensity:2,emissive:"#385076"}),o=[];for(let l=0;l<22;l++){let c=.065+.79*(l+.5)/22,h=l*2.4+.82,u=1.95*(1-c)**.9+.31,d=new St;d.position.set(u*Math.cos(h),.62+4.7*c,u*Math.sin(h));let f=new ye(s,n.gilt);f.position.y=.162;let p=new ye(i[l%2],n.gilt),_=new ye(r,a);_.position.y=-.144,_.scale.y=1.6,d.add(p,f,_),n.treeGroup.add(d),o.push(d)}return(l,c)=>{let h=Math.atan2(n.camera.position.x,n.camera.position.z);o.forEach((u,d)=>{let f=n.reducedMotion?0:l*1.6+d,p=Math.cos(d*2.4+.82+h-Math.PI/2),_=ei.smoothstep(c,.64,.9)*ei.smoothstep(p,.04,.35)*(.74+.14*Math.sin(d*9));u.visible=_>.01,u.scale.set(_/n.world.scale.x,_,_/n.world.scale.x),u.rotation.set(0,h+.32*Math.sin(f),.17*Math.cos(f))})}}function Hm(n){let e=new ut,t=[];for(let r=0;r<14500;r++)t.push(Math.random(),Math.random(),Math.random());e.setAttribute("position",new Be(t,3));let i={time:{value:0},theme:{value:0},aspect:{value:1},size:{value:1}},s=new bi(e,new dt({uniforms:i,transparent:!0,depthWrite:!1,blending:Si,vertexShader:`
      uniform float theme,time,aspect,size;
      varying vec3 c;
      void main(){
        float k=floor(position.z*7.);
        float t=fract(time*.28+k*.317);
        float a=floor(position.x*72.)*6.283/72.+position.y*.016;
        float trail=fract(position.x*72.);
        vec2 pos;
        if(theme>1.5){
          float id=floor(time*.28+k*.317)+k*21.;
          vec2 origin=vec2(sign(sin(id+1.))*(.37+.45*fract(id*.376)),.21+.61*fract(id*.754));
          float r=(1.-exp(-t*4.))*(.16+.22*step(.65,position.y)+.09*fract(sin(floor(position.x*72.)*87.17)*467.))*(.68+.32*trail)*(.79+.22*sin(id));
          pos=origin+vec2(cos(a)*r/aspect,sin(a)*r-.36*t*t);
          c=(.6+.5*cos(vec3(0.,2.,4.)+id))*(1.-smoothstep(.23,.91,t))*(.15+1.44*pow(trail,4.))*(.5+.5*position.y);
        }else{
          pos=vec2(position.x*2.-1.+.03*sin(time+position.y*50.),fract(position.y+time*.046)*1.8-.82);
          c=vec3(1.,.52,.08)*(.22+.2*sin(time+position.x*48.));
        }
        gl_Position=vec4(pos,.9999,1.);
        gl_PointSize=size*(theme>1.5?1.3+trail*2.9:3.+15.*pow(position.z,6.));
      }`,fragmentShader:"varying vec3 c;void main(){vec2 d=gl_PointCoord-.5;gl_FragColor=vec4(c*exp(-dot(d,d)*21.),1.);}"}));return s.frustumCulled=!1,s.renderOrder=-5,n.scene.add(s),r=>{s.visible=n.theme===1||n.theme===2,e.setDrawRange(0,n.theme===1?420:14500),i.theme.value=n.theme||0,i.time.value=n.reducedMotion?1:r,i.aspect.value=n.camera.aspect,i.size.value=n.height*n.dpr/870}}var qr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Oi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},y1=new Ns(-1,1,1,-1,0,1),Ed=class extends ut{constructor(){super(),this.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Be([0,2,0,0,2,0],2))}},b1=new Ed,fs=class{constructor(e){this._mesh=new ye(b1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,y1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var hh=class extends Oi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=tn.clone(e.uniforms),this.material=new dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new fs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Io=class extends Oi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},uh=class extends Oi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var dh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ee);this._width=i.width,this._height=i.height,t=new zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hh(qr),this.copyPass.material.blending=zn,this.timer=new lo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Io!==void 0&&(a instanceof Io?i=!0:a instanceof uh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var fh=class extends Oi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Pe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Gm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Yr=class n extends Oi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ee(e.x,e.y):new ee(256,256),this.clearColor=new Pe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new zt(r,a,{type:Xt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new zt(r,a,{type:Xt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new zt(r,a,{type:Xt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Gm;this.highPassUniforms=tn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=tn.clone(qr.uniforms),this.blendMaterial=new dt({uniforms:this.copyUniforms,vertexShader:qr.vertexShader,fragmentShader:qr.fragmentShader,premultipliedAlpha:!0,blending:Si,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Pe,this._oldClearAlpha=1,this._basic=new mn,this._fsQuad=new fs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ee(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new dt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Yr.BlurDirectionX=new ee(1,0);Yr.BlurDirectionY=new ee(0,1);var Lo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ph=class extends Oi{constructor(){super(),this.isOutputPass=!0,this.uniforms=tn.clone(Lo.uniforms),this.material=new Ur({name:Lo.name,uniforms:this.uniforms,vertexShader:Lo.vertexShader,fragmentShader:Lo.fragmentShader}),this._fsQuad=new fs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===uo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===po?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Us?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===go?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===mo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var mh=class extends Rs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new gn;e.deleteAttribute("uv");let t=new Bt({side:ri}),i=new Bt,s=new Bn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ye(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ss(e,i,6),o=new kt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ye(e,Zr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ye(e,Zr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ye(e,Zr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ye(e,Zr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ye(e,Zr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ye(e,Zr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Zr(n){return new no({color:0,emissive:16777215,emissiveIntensity:n})}var Do=new D;function Xi(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Do.copy(e),Do[i]=0,Do.normalize();let c=.5*a/(a+o),h=1-Do.angleTo(n)/l;return Math.sign(Do[t])===1?h*c:o/(a+o)+c+c*(1-h)}var yn=class n extends gn{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,h=new D(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,_=new D,m=.5/a;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:_.set(1,0,0),f[v+0]=Xi(_,c,"z","y",r,i),f[v+1]=1-Xi(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[v+0]=1-Xi(_,c,"z","y",r,i),f[v+1]=1-Xi(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[v+0]=1-Xi(_,c,"x","z",r,e),f[v+1]=Xi(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),f[v+0]=1-Xi(_,c,"x","z",r,e),f[v+1]=1-Xi(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),f[v+0]=1-Xi(_,c,"x","y",r,e),f[v+1]=1-Xi(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[v+0]=Xi(_,c,"x","y",r,e),f[v+1]=1-Xi(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Vm(n){let e=1225,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,i=new ut,s=[],r=[],a=n.qualityName==="low"?36e3:54e3;for(let u=0;u<a;u++){let d=u<a*.18,f=1-Math.sqrt(1-t()),p=t()*6.283,_=t()+t()+t()-1.5,m=1.95*(1-f)**.9+.025;if(d)p=21.4*f+.1+_*.08,f=.045+.89*f+.016*Math.sin(2*p+.6)+.008*Math.sin(p*4)+.066*_,m=1.95*Math.max(0,1-f)**.9+.43-.23*f+.054*Math.sin(p*4)+.12*(t()-.5);else{let g=.12*Math.sin(9*p+18*f+2*Math.sin(4*p-20*f))+.068*Math.sin(19*p-51*f);m=(m+(.15+g)*Math.min(1,6*(1-f)))*(t()<.38?Math.sqrt(t()):.95+.18*_),f+=.024*_-.055*g}s.push(m*Math.cos(p),.62+4.7*f,m*Math.sin(p)),r.push(t(),t(),t(),+d)}i.setAttribute("position",new Be(s,3)),i.setAttribute("seed",new Be(r,4));let o={heart:{value:0},orbit:{value:0},time:{value:0},p:{value:0},scale:{value:1},theme:{value:0},tint:{value:new Pe}},l=new ut;l.setAttribute("position",new Be(s.slice(Math.floor(a*.2)*3,Math.floor(a*.28)*3),3));let c=new bi(l,new dt({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`uniform float scale;void main(){
      vec4 mv=modelViewMatrix*vec4(position*vec3(.93,1.,.93),1.);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=.42*scale/max(1.,-mv.z);
    }`,fragmentShader:`uniform float theme,p;void main(){
      vec2 q=gl_PointCoord-.5;
      vec3 c=theme<.5?vec3(.21,.047,.105):theme<1.5?vec3(.018,.014,.044):vec3(.009,.019,.075);
      if(theme>2.5)c=vec3(.003,.043,.018);
      gl_FragColor=vec4(c,exp(-dot(q,q)*18.)*.15*smoothstep(.55,.96,p));
    }`}));c.renderOrder=-1,n.treeGroup.add(c);let h=new bi(i,new dt({uniforms:o,transparent:!0,depthWrite:!1,blending:us,vertexShader:`
    attribute vec4 seed;
    uniform float time,p,scale,theme,heart,orbit;
    uniform vec3 tint;
    varying vec3 light;
    varying float energy;
    void main(){
      vec3 pos=position;
      float h=pos.y/5.5;
      float delay=.25*seed.z+.32*h;
      float flight=1.-smoothstep(delay*.49,.54+delay*.79,p);
      float angle=atan(pos.z,pos.x)-orbit*seed.w+flight*(8.+seed.y*5.+time*.21);
      float radius=length(pos.xz)+flight*(1.3+seed.x*8.);
      pos.xz=radius*vec2(cos(angle),sin(angle));
      pos.y=mix(pos.y,3.+(fract(seed.y*63.)-.5)*10.+sin(time+seed.z*40.),flight);
      pos+=.019*sin(time*1.6+pos.zxy*6.+seed.xyz*20.);
      vec4 mv=modelViewMatrix*vec4(pos,1.);
      float a=seed.x*6.283;
      float b=seed.z*6.283;
      float r=.11*(.65+.36*sqrt(seed.y))+.016*cos(b);
      vec2 love=vec2(16.*pow(abs(sin(a)),3.)*sign(sin(a)),13.*cos(a)-5.*cos(2.*a)-2.*cos(3.*a)-cos(4.*a));
      float fit=min(1.,1.36*projectionMatrix[1][1]/projectionMatrix[0][0]);
      vec3 target=vec3(love*r*fit+vec2(.09*sin(b),.25),-11.+.4*sin(b));
      mv.xyz=mix(mv.xyz,target,heart*(.96+.04*seed.z));
      gl_Position=projectionMatrix*mv;
      float tw=.5+.5*sin(time*(1.+seed.z*2.)+seed.x*100.);
      float hot=pow(seed.y,12.);
      float size=(.011+.013*seed.x+.009*hot)*(.9+.18*tw);
      gl_PointSize=clamp(size*scale/max(1.,-mv.z),1.35,9.);
      vec3 rose=mix(vec3(1.,.19,.49),vec3(1.,.62,.82),seed.z);
      vec3 gold=mix(vec3(.56,.24,.052),vec3(1.,.86,.52),seed.z);
      float layer=length(position.xz)/max(.16,2.2*(1.-h)+.16);
      vec3 gala=mix(vec3(.27,.34,.92),vec3(.23,.85,1.),smoothstep(.45,.96,layer));
      gala=mix(gala,vec3(1.,.38,.54),smoothstep(.77,.95,seed.z));
      if(theme>1.5)gl_PointSize*=.72+.6*layer+.42*hot;
      light=theme<.5?rose:theme<1.5?gold:gala*gala;
      light=mix(light,vec3(1.,.66,.42),hot*.58+seed.w*.37)*tint;
      if(theme>2.5)light=mix(vec3(.008,.13,.057),vec3(.13,.78,.31),seed.z*seed.z);
      if(theme>2.5 && (seed.w>.5||hot>.8))light=vec3(1.,.53,.13);
      light=mix(light,vec3(1.,.64,.78),.15*heart);
      energy=(.12+.46*tw+hot*1.8)*(.55+.55*seed.w+.3*h);
      energy*=mix(.64-.34*h+.28*seed.w,.85,flight)*(1.-.58*heart);
      if(theme>1.5)energy*=.4+smoothstep(.55,1.,layer);
      if(theme>.5 && theme<1.5)energy*=.74;
      energy*=mix(.33,1.,smoothstep(.3,2.,-mv.z));
    }`,fragmentShader:`
      varying vec3 light;
      varying float energy;
      void main(){
        vec2 q=abs(gl_PointCoord-.5)*2.;
        float d=dot(q,q);
        float a=exp(-d*6.)+.15*exp(-d*2.)+.32*exp(-min(q.x,q.y)*32.-d*4.);
        gl_FragColor=vec4(light*(.5+.52*min(1.,energy)),(1.-smoothstep(.32,.87,d))*(.24+.69*min(1.,energy*2.)));
      }`}));return h.frustumCulled=!1,h.renderOrder=3,n.treeGroup.add(h),(u,d)=>{c.visible=d>.55,o.heart.value=n.heart||0,o.orbit.value=n.orbit||0,o.p.value=d,o.time.value=n.reducedMotion?0:u,o.theme.value=n.theme||0,o.tint.value.copy(n._paletteTint),o.scale.value=n.height*n.dpr*.5/Math.tan(ei.degToRad(n.camera.fov)*.5)}}var $r=class n extends ye{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=t.color!==void 0?new Pe(t.color):new Pe(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||n.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Di,u=new D,d=new D,f=new D,p=new ft,_=new D(0,0,-1),m=new At,g=new D,v=new D,M=new At,b=new ft,E=new zt(r,a,{samples:c,type:Xt}),T=new dt({name:l.name!==void 0?l.name:"unspecified",uniforms:tn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=E.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=b,this.material=T,this.onBeforeRender=function(x,y,R){let A=this.getReflectionCamera(R);if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(R.matrixWorld),p.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),g.subVectors(d,f),g.dot(u)>0===!0&&this.forceUpdate===!1)return;g.reflect(u).negate(),g.add(d),p.extractRotation(R.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(f),v.subVectors(d,_),v.reflect(u).negate(),v.add(d),A.position.copy(g),A.up.set(0,1,0),A.up.applyMatrix4(p),A.up.reflect(u),A.lookAt(v),A.far=R.far,A.updateMatrixWorld(),A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(A.projectionMatrix),b.multiply(A.matrixWorldInverse),b.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(A.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let I=A.projectionMatrix;A.isOrthographicCamera?(M.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],M.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],M.z=-R.far,M.w=1):(M.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],M.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],M.z=-1,M.w=(1+I.elements[10])/I.elements[14]),m.multiplyScalar(2/m.dot(M)),I.elements[2]=m.x,I.elements[6]=m.y,A.isOrthographicCamera?(I.elements[10]=m.z-o,I.elements[14]=m.w-1):(I.elements[10]=m.z+1-o,I.elements[14]=m.w),i.visible=!1;let N=x.getRenderTarget(),L=x.xr.enabled,B=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(E),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(y,A),x.xr.enabled=L,x.shadowMap.autoUpdate=B,x.setRenderTarget(N);let V=R.viewport;V!==void 0&&x.state.viewport(V),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()},this.getReflectionCamera=function(x){let y=this._reflectionCameras.get(x);return y===void 0&&(y=x.clone(),this._reflectionCameras.set(x,y)),y}}};$r.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Ad=`
  uniform sampler2D field;
  float n(vec2 p){
    vec2 f=fract(p);
    return texture2D(field,(floor(p)+f*f*(3.-2.*f)+.5)/256.).r;
  }
  float clouds(vec2 p){
    float total=0., weight=.46;
    for(int i=0;i<7;i++){
      total+=weight*n(p);
      p=mat2(1.6,1.26,-1.26,1.6)*p+17.;
      weight*=.54;
    }
    return total;
  }
`,M1=`
  ${Ad}
  uniform float time;
  uniform vec2 shift;  varying vec2 st; uniform float theme;
  varying vec2 screen;
  float stars(vec2 uv,float density,float threshold,float size){
    vec2 g=mat2(.8,.6,-.6,.8)*uv*density;
    g+=.08*sin(g.yx*.68);
    vec4 r=texture2D(field,(floor(g)+.5)/256.);
    vec2 p=abs(fract(g)-.12-.76*r.xy);
    float d=dot(p,p)/(size*size);
    float sparkle=exp(-d)+.065*exp(-d*.06);
    if(density<45.) sparkle+=.28*exp(-min(p.x,p.y)*130.-length(p)*9.);
    return sparkle*smoothstep(threshold,1.,r.z)*(.78+.22*sin(time*1.6+43.*r.w));
  }
  void main(){
    vec2 v=screen+shift;
    vec2 q=vec2(v.x,v.y-.53*v.x-.09*sin(v.x*6.)-.043);
    float fog=clouds(q*4.8+7.);
    float gas=clouds(q*11.+fog*2.+3.);
    float dust=clouds(q*43.+gas*3.);
    float h=q.y+.18*(fog-.52)+.025*(gas-.5);
    float band=exp(-abs(h)*8.);
    float core=exp(-abs(h+.015)*27.);
    float detail=max(.02,gas+.56*(fog-.5)+.5*(dust-.5)-.23);
    vec3 c=vec3(.009,.012,.049)+vec3(.028,.037,.094)*fog;
    c+=vec3(.09,.045,.16)*pow(fog,2.)*1.8;
    vec3 nebula=mix(vec3(.075,.21,.63),vec3(.62,.115,.355),smoothstep(.28,.71,fog+.18*sin(q.x*8.)));
    c+=nebula*band*(detail*1.65+.1);
    c+=vec3(1.,.54,.57)*core*detail*detail*3.;
    c*=1.-.65*exp(-abs(h-.007)*86.)*smoothstep(.34,.63,dust);
    // Backlit curtains, with a scalloped lower edge and fine vertical rays.
    float x=v.x+.22*v.y+.024*sin(time*.19+v.x*13.);
    float a=v.y+.17+.047*sin(x*9.+time*.14)+.026*sin(x*22.+.5);
    float curtain=exp(-abs(a)*mix(45.,10.,step(0.,a)));
    c+=mix(vec3(.03,.33,.43),vec3(.29,.086,.31),fog)*curtain*(.22+n(vec2(x*115.,time*.08))*.44+n(vec2(x*28.,8.))*.45);
    c+=vec3(.25,.108,.19)*exp(-abs(screen.y+.23)*8.);
    float s=stars(v,357.,.68,.18)*(.15+band*1.5)*detail+
            stars(v,133.,.82,.105)*(.6+band)+stars(v,39.,.83,.046)*2.8;
    c*=.21;
    c+=vec3(.57,.36,.69)*pow(detail,2.)*band*.54;
    c+=vec3(.52,.62,.92)*stars(v+shift*.2,620.,.59,.25)*band*detail*2.;
    c+=vec3(.022,.034,.105)*exp(-abs(h-.075)*14.);
    c+=mix(vec3(.61,.76,1.),vec3(1.,.79,.65),dust)*s*.54;
    c+=vec3(.035,.009,.06)*(.5+.5*sin(v.x*9.+time*.24+fog*4.));
    if(theme>.5 && theme<1.5)c=mix(c*vec3(.48,.74,.82),vec3(.43,.25,.09),.27*band*gas);
    if(theme>2.5)c=c*vec3(.35,1.12,.73);else if(theme>1.5)c=c.bgr*vec3(.22,.67,1.48);
    float mist=clouds(vec2(v.x*4.+time*.014,v.y*12.)+gas);
    float bank=exp(-abs(st.y-.264+.132*(mist-.5))*15.);
    c+=vec3(.18,.13,.27)*bank*mist;
    c+=vec3(.17,.093,.16)*exp(-abs(st.y-.262)*56.)*(.35+mist);
    gl_FragColor=vec4(c,1.);
  }
`,S1=`
  ${Ad}
  varying vec4 projected;
  varying vec2 p;
  uniform sampler2D tDiffuse;
  void main(){
    vec2 uv=projected.xy/projected.w;
    float drift=clouds(p*vec2(.96,1.7));
    float powder=n(p*48.);
    float crystals=n(p*250.);
    float frost=smoothstep(.32,.75,drift+.12*(powder-.5)+.07*(crystals-.5));
    float r=length(p);
    float streak=n(p*vec2(8.,100.))-.5;
    uv+=vec2(.008*streak,.018*streak+.016*(drift-.5));
    vec3 reflection=texture2D(tDiffuse,uv).rgb*.5;
    reflection+=texture2D(tDiffuse,uv+vec2(.003,.005)).rgb*.25;
    reflection+=texture2D(tDiffuse,uv-vec2(.003,.005)).rgb*.25;
    vec3 snow=mix(vec3(.055,.065,.14),vec3(.37,.35,.54),frost);
    snow+=vec3(.27,.06,.09)*exp(-.21*r*r);
    snow*=.74+.22*powder+.15*crystals;
    snow+=vec3(.95,.77,.67)*smoothstep(.88,.995,crystals)*smoothstep(.57,.82,powder);
    vec3 c=snow*(.45+.5*smoothstep(1.1,3.,r))+min(reflection,vec3(3.))*(.63-.44*frost);
    c=mix(c,vec3(.15,.082,.218),smoothstep(3.,10.,r));
    c+=vec3(.19,.13,.26)*smoothstep(2.,6.,r)*smoothstep(.32,.85,drift);
    gl_FragColor=vec4(c*.51,1.-smoothstep(3.1,7.4,r+drift*1.6));
  }
`;function w1(n){let e=new ut,t=new Float32Array(3*5600);for(let s=0;s<t.length;s++)t[s]=Math.random();e.setAttribute("position",new Wt(t,3));let i=new bi(e,new dt({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float time,storm,scale,density;
      varying float phase,alpha,petal,blur,large;
      void main(){
        float seed=fract(position.x*531.7);
        float speed=fract(position.z*341.7);
        phase=seed*6.283+time*(speed-.46)*2.;
        vec3 world=(position-.5)*vec3(32.,12.,32.);
        world.y=mod(world.y-time*(.24+speed*.48),12.)-.2;
        world.x+=1.2*sin(time*.46+.21*world.z)+.31*cos(phase)+.27*sin(world.y*2.+seed*5.);
        world.z+=.35*cos(time*.7+world.x);
        vec4 mv=viewMatrix*vec4(world,1.);
        float z=-mv.z;
        petal=step(.96,seed);
        large=step(.85,seed);
        blur=1.-smoothstep(1.,5.,z);
        alpha=(.35+.55*speed)*smoothstep(.4,2.,z)*(1.-.69*blur)*smoothstep(-.1,.25,world.y);
        alpha*=1.-smoothstep(19.,32.,z);
        alpha*=1.-smoothstep(density+.52*storm,density+.52*storm+.05,fract(speed*98.));
        gl_PointSize=clamp(scale*(.018+.044*speed+large*.062+petal*.085+blur*.14)/max(.1,z),1.4,150.);
        gl_Position=projectionMatrix*mv;
      }
    `,fragmentShader:`
      varying float phase,alpha,petal,blur,large;
      uniform float gold;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        p=mat2(cos(phase),sin(phase),-sin(phase),cos(phase))*p;
        float r=length(p);
        float k=exp(-6.*r*r);
        vec3 color=mix(vec3(.94,1.1,1.45),vec3(1.9,.92,.28),gold);
        if(petal>.5){
          p.x*=1.35+.45*sin(phase);
          k=1.-smoothstep(.58-.44*blur,.79+.17*blur,length(p)+.14*p.y+.19*exp(-abs(p.x)*9.)*p.y);
          color=mix(vec3(.69,.078,.26),vec3(1.8,.81,1.03),clamp(.52+p.y*.65,0.,1.));
        }else if(large>.5){
          float arm=abs(mod(atan(p.y,p.x)+.524,1.047)-.524);
          vec2 q=vec2(cos(arm),sin(arm))*r;
          float d=min(q.y,abs(abs(q.x-.46)-q.y)*.65+max(q.y-.15,0.));
          k=.32*k+(1.-smoothstep(.035,.105,d))*(1.-smoothstep(.57,.79,r));
        }
        gl_FragColor=vec4(color,alpha*mix(k,exp(-3.*r*r),blur));
      }
    `}));return i.frustumCulled=!1,i.renderOrder=8,i}function Wm(n){let e=new Uint8Array(262144),t=1214;for(let d=0;d<e.length;d++)t=Math.imul(t,1664525)+1013904223>>>0,e[d]=t>>>24;let i=new Cs(e,256,256);i.wrapS=i.wrapT=Sr,i.minFilter=i.magFilter=si,i.needsUpdate=!0;let s=Um(n),r={theme:{value:0},field:{value:i},shift:{value:new ee},time:{value:0},scale:{value:1},gold:{value:0},storm:{value:0},density:{value:.45}},a=new ye(new Mi(2,2),new dt({uniforms:r,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec2 screen;varying vec2 st;
      void main(){
        st=uv;screen=position.xy/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
        gl_Position=vec4(position.xy,.999,1.);
      }
    `,fragmentShader:M1}));a.frustumCulled=!1,a.renderOrder=-1e3;let o=new $r(new Mi(120,120),{textureWidth:512,textureHeight:384,multisample:0,shader:{uniforms:{...$r.ReflectorShader.uniforms,field:{value:null}},vertexShader:`
        uniform mat4 textureMatrix;
        varying vec4 projected;
        varying vec2 p;
        void main(){
          p=position.xy;
          projected=textureMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }
      `,fragmentShader:S1}});o.material.uniforms.field.value=i,o.material.transparent=!0,o.material.depthWrite=!1,o.renderOrder=-10,o.rotation.x=-Math.PI/2;let l=o.onBeforeRender,c=-1;o.onBeforeRender=function(...d){let f=performance.now();c>=0&&f-c<(n.qualityName==="low"?110:54)||(c=f,l.apply(this,d))};let h=new ye(a.geometry,new dt({transparent:!0,uniforms:r,depthWrite:!1,vertexShader:a.material.vertexShader,fragmentShader:`
      ${Ad}
      varying vec2 st;

      uniform float time;
      void main(){
        float height=.264-st.y;
        if(height<-.052 || height>.23)discard;
        float w=n(st*vec2(80.,900.)+time*.17);
        float fog=clouds(st*vec2(6.,24.)+vec2(time*.036,0.));
        float edge=height+.052*(fog-.51);
        float mist=exp(-abs(edge)*45.)*(.17+.53*fog);
        gl_FragColor=vec4(vec3(.24,.155,.33),mist);
      }`}));h.frustumCulled=!1,h.renderOrder=-9,n.scene.add(a,o,h,w1(r));let u=0;return(d,f)=>{r.time.value+=(d-u)*(n.reducedMotion?.09:1)*(1+2.4*n._storm),u=d,s.update(n.city||0,d),r.theme.value=n.theme||0,r.storm.value=n._storm,r.gold.value+=((n._goldSnow||n.theme===1?1:0)-r.gold.value)*.08,r.density.value=.43*n.quality.snow+.16*(1-f),r.scale.value=n.height*n.dpr*.5/Math.tan(ei.degToRad(n.camera.fov)*.5);let{x:p,y:_}=n.camera.position;r.shift.value.set(-p*.009,(_-4)*-.008)}}function Xm(n){let e=new St;n.treeGroup.add(e),e.renderOrder=2;let t={theme:{value:0},wind:{value:0},reveal:{value:0},clock:{value:0}};for(let s=0;s<2;s++){let r=[],a=[],o=[];for(let h=0;h<=512;h++){let u=h/512,d=21.4*u+.1+s*.065,f=.045+.89*u+.016*Math.sin(2*d+.6)+.008*Math.sin(d*4)+s*.027;for(let p=0;p<=12;p++){let _=p/12-.5,m=_*(.29-.16*u)*(s?.38:1),g=Math.sin(d*1.7)*.94,v=1.95*Math.pow(1-f,.9)+.43-.23*u+.054*Math.sin(d*4)+m*Math.sin(g)+.02*Math.sin(13*_+d);r.push(v*Math.cos(d),.62+4.7*f+m*Math.cos(g),v*Math.sin(d)),a.push(u,_+.5);let M=h*13+p;h*p&&o.push(M-14,M-13,M,M-14,M,M-1)}}let l=new ut;l.setAttribute("position",new Be(r,3)),l.setAttribute("uv",new Be(a,2)),l.setIndex(o);let c=new dt({uniforms:t,transparent:!0,depthWrite:!1,side:Qt,vertexShader:`varying vec2 st;uniform float wind,clock;
      void main(){
        st=uv;
        float a=uv.x*21.4;
        float v=uv.y-.5;
        float phase=clock*1.7-a*1.37;
        vec3 pos=position;
        float lift=wind*sin(uv.x*3.14159);
        pos.xz+=vec2(cos(a),sin(a))*lift*(.08+.042*sin(phase)+.02*cos(phase*3.+v*4.));
        pos.y+=lift*(.047*sin(phase+.7)+v*.048*cos(phase*3.));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
      }`,fragmentShader:`varying vec2 st; uniform float reveal,clock,theme;
      void main(){
        float v=st.y, d=min(v,1.-v);
        float seam=1.-smoothstep(.012,.036,d);
        float fold=sin(v*18.+st.x*93.);
        float spark=pow(max(0.,cos(st.x*116.-clock*1.6)),16.);
        vec3 c=mix(vec3(1.,.59,.83),vec3(1.8,1.05,.64),seam);
        float silk=exp(-abs(v-.5-.14*sin(st.x*56.+clock))*16.);
        float alpha=.075+.1*fold+.12*cos(v*89.)+.55*seam+.51*silk;
        c+=vec3(.77,.31,.27)*silk*(1.+spark*2.);
        if(theme>.5 && theme<1.5)c=mix(c,vec3(1.3,.89,.46),.78);
        if(theme>2.5)c=vec3(1.,.57,.12);else if(theme>1.5)c=mix(c,vec3(.39,.75,1.6),.44+.36*sin(st.x*37.+clock));
        gl_FragColor=vec4(c*(1.+spark*.9+.14*fold),alpha*smoothstep(st.x,st.x+.08,reveal));
      }`});e.add(new ye(l,c))}let i=new St;n.scene.add(i);for(let s=0;s<22;s++){let r=new Mi(1,1,160,1),a=new dt({uniforms:{fade:{value:1},phase:{value:s},p:{value:0}},transparent:!0,depthWrite:!1,blending:Si,side:Qt,vertexShader:`uniform float phase,p; varying vec2 st;
        void main(){
          st=uv; float t=p-.23*(1.-uv.x);
          float a=phase*.9-13.*t+.09*sin(phase*81.);
          float r=8.*pow(1.-t,2.)+.39+.23*sin(phase);
          float y=.5+5.*t+sin(a*.8+phase*.24)*(1.-t)*1.95;
          vec4 pos=modelViewMatrix*vec4(r*cos(a),y,r*sin(a),1.);
          pos.y+=(uv.y-.5)*(.049+.23*mod(phase,2.))*uv.x;
          gl_Position=projectionMatrix*pos;
        }`,fragmentShader:`varying vec2 st; uniform float p,fade;
        void main(){
          float f=pow(1.-abs(st.y*2.-1.),3.)*st.x*st.x;
          gl_FragColor=vec4(4.4,2.21,1.09,fade*f*smoothstep(.01,.25,p)*(1.-smoothstep(.74,1.,p)));
        }`}),o=new ye(r,a);o.frustumCulled=!1,i.add(o)}return(s,r)=>{if(e.rotation.y=n.orbit,t.theme.value=n.theme||0,t.wind.value=n.wind,t.clock.value=s,t.reveal.value=(r-.46)*2.2,i.visible=r>0&&r<1,i.visible)for(let a of i.children)a.material.uniforms.p.value=r,a.material.uniforms.fade.value=.26*(1-n.heart)**3}}var bn=Math.PI*2,Kr=Object.freeze({baseY:.62,height:4.7,baseRadius:1.95,starY:5.51}),ps=Object.freeze({targetY:2.83,radiusX:2.7,radiusY:3.44}),No=Object.freeze({high:{dpr:1.75,bloom:!0,snow:1,density:1},medium:{dpr:1.35,bloom:!0,snow:.74,density:.78},low:{dpr:1,bloom:!1,snow:.5,density:.5}}),Jr=Object.freeze([{id:"rose",name:"\u73AB\u7470",lights:["#ffd8c4","#ffb4d0","#fff0d6"],ornaments:["#ff90b8","#ffb0cd","#ffd3e1","#e9b576"],key:"#ffe2d0",fill:"#ff598f",rim:"#ff9bbd",tint:"#ffffff",lightCore:"#ffd7a2"},{id:"champagne",name:"\u9999\u69DF",lights:["#ffe0ad","#fff0cf","#ffd0b0"],ornaments:["#ffe2c4","#f3c084","#fff0da","#e4aa6a"],key:"#ffe6c5",fill:"#ffb06f",rim:"#ffd5a6",tint:"#fff0e0",lightCore:"#ffc77d"},{id:"aurora",name:"\u6781\u5149",lights:["#ffd2e8","#bdf1ef","#d8c9ff"],ornaments:["#ffb7dc","#a9e6e0","#d8c7ff","#ffe2bf"],key:"#ffe5ed",fill:"#a78bff",rim:"#7ee7df",tint:"#f2eaff",lightCore:"#bfe9ff"}]),T1=[{t:.48,angle:.25},{t:.79,angle:1.24},{t:.22,angle:2.26},{t:.7,angle:3.12},{t:.44,angle:4.02},{t:.73,angle:5.14},{t:.36,angle:6}],E1=[{angle:.88,radius:2.47,w:.64,h:.54,d:.64,color:"#ff88b2",lid:"#ff9fc2"},{angle:2.26,radius:2.47,w:.58,h:.7,d:.58,color:"#7e214a",lid:"#9c2f5c"},{angle:5.07,radius:2.55,w:.6,h:.46,d:.6,color:"#ffe3d7",lid:"#fff0e7"}];function A1(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Rd(n){return Kr.baseRadius*Math.pow(Math.max(0,1-n),.9)+.025}function R1(n,e,t=1){let i=Math.min(n,.985),s=Rd(i)*t,o=(Rd(Math.min(.995,i+.002))*t-s)/.002/Kr.height;return new D(Math.cos(e),-o*.8,Math.sin(e)).normalize()}function Hs(n,e,t=0,i=1){let s=Rd(n)*i,r=R1(n,e,i),a=new D(Math.cos(e)*s,Kr.baseY+n*Kr.height,Math.sin(e)*s);return a.addScaledVector(r,t),{position:a,normal:r,angle:e,t:n}}function Ai(n){return new Pe(n)}function qm(n=128,e=[]){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d"),s=i.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);for(let[a,o]of e)s.addColorStop(a,o);i.fillStyle=s,i.fillRect(0,0,n,n);let r=new Ps(t);return r.colorSpace=ni,r.needsUpdate=!0,r}function C1(){return qm(256,[[0,"rgba(0,0,0,0.88)"],[.35,"rgba(0,0,0,0.55)"],[.68,"rgba(0,0,0,0.16)"],[1,"rgba(0,0,0,0)"]])}function P1(n=.38,e=.165){let t=new ji;for(let i=0;i<10;i+=1){let s=i%2===0?n:e,r=i/10*bn-Math.PI/2,a=Math.cos(r)*s,o=Math.sin(r)*s;i===0?t.moveTo(a,o):t.lineTo(a,o)}return t.closePath(),t}var gh=class{constructor({canvas:e,quality:t="high",reducedMotion:i=!1}){this.canvas=e,this.qualityName=t,this.quality=No[t]||No.high,this.reducedMotion=i,this.width=1,this.height=1,this.time=0,this.hoverId=null,this.paletteIndex=0,this.heroItems=new Map,this.hitList=[],this.gen=A1(12252026),this.tmpVec=new D,this._starWorld=new D,this._facingWorld=new D,this.raycaster=new co,this.ndc=new ee,this._paletteTint=new Pe("#ffffff"),this._paletteTintTarget=new Pe("#ffffff"),this._stormUntil=-1,this._storm=0,this._danceUntil=-1,this._crownFlash=0,this._envelopeVisible=!1,this._envelopeScale=0,this._qualityDirty=!1,this.glowTexture=qm(128,[[0,"rgba(255,255,255,1)"],[.16,"rgba(255,255,255,0.82)"],[.45,"rgba(255,255,255,0.24)"],[1,"rgba(255,255,255,0)"]]),this.shadowTexture=C1(),this._initRenderer(),this._initScene(),this._build(),this.setQuality(this.qualityName)}_initRenderer(){this.renderer=new rh({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor(1640982,1),this.renderer.outputColorSpace=ni,this.renderer.toneMapping=Us,this.renderer.toneMappingExposure=.84}_initScene(){this.scene=new Rs,this.scene.background=new Pe("#190a16"),this.scene.fog=new Na("#1b0918",.025),this.camera=new di(34,1,.1,80),this.camera.position.set(0,3.65,11.8);let e=new Wr(this.renderer),t=new mh;this.envMap=e.fromScene(t,.04).texture,this.scene.environment=this.envMap,this.scene.environmentIntensity=.62,t.dispose?.(),e.dispose(),this.hemi=new ro("#ffd0df","#260b1c",.3),this.scene.add(this.hemi),this.keyLight=new kr("#ffe4d5",1),this.keyLight.position.set(4.2,7.2,7.5),this.scene.add(this.keyLight),this.rimLight=new kr("#ff8cb6",.62),this.rimLight.position.set(-4.4,3.6,-5.4),this.scene.add(this.rimLight),this.fillLight=new Bn("#ff4f91",8,9,2),this.fillLight.position.set(-.4,2.65,.6),this.scene.add(this.fillLight),this.starLight=new Bn("#ffc586",3.2,4.2,2),this.starLight.position.set(0,Kr.starY-.1,0),this.scene.add(this.starLight),this.floorLight=new Bn("#ff86b3",1.3,8,2),this.floorLight.position.set(2.8,1,3.1),this.scene.add(this.floorLight),this.composer=new dh(this.renderer),this.renderPass=new fh(this.scene,this.camera),this.bloomPass=new Yr(new ee(1,1),.045,.28,1.65),this.outputPass=new ph,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.outputPass)}_build(){this.world=new St,this.scene.add(this.world),this.treeGroup=new St,this.world.add(this.treeGroup),this.progress=0,this.scatter=0,this.festival=Hm(this),this.wind=0,this.winter=Wm(this),this.petals=Vm(this),this.silk=Xm(this),this._createFairyLights(),this._createFillerBaubles(),this._createHeroObjects(),this.charms=zm(this);let e=this.stand=new St;this.world.add(e);let t=new ye(new Ni(.85,.68,.84,96),new Bt({color:3351617,roughness:.69}));t.position.y=.42,e.add(t);for(let s of[.035,.095,.44,.48]){let r=new ye(new Ti(.685+s*.202,.016,8,96),this.gilt);r.position.y=s,r.rotation.x=Math.PI/2,e.add(r)}let i=new ye(new Mi(5.7,5.7),new mn({map:this.shadowTexture,transparent:!0,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.004,e.add(i)}_createFairyLights(){let e=this.gen,t=[{phase:.4,turns:2.6,count:88,direction:1},{phase:2.8,turns:3.2,count:86,direction:-1},{phase:5,turns:2.2,count:72,direction:1}],i=[];for(let f of t)for(let p=0;p<f.count;p+=1){let _=p/(f.count-1),m=.055+_*.885,g=f.phase+f.direction*f.turns*bn*_+(e()-.5)*.16,v=Hs(m,g,.16+e()*.1,1.1);i.push({position:v.position,size:.025+e()*.035,phase:e(),seed:e(),palette:Math.floor(e()*3)})}let s=new Float32Array(i.length*3),r=new Float32Array(i.length*3),a=new Float32Array(i.length),o=new Float32Array(i.length),l=new Float32Array(i.length);this.fiberPaletteIndices=new Uint8Array(i.length);let c=Jr[0].lights;i.forEach((f,p)=>{s[p*3]=f.position.x,s[p*3+1]=f.position.y,s[p*3+2]=f.position.z;let _=Ai(c[f.palette]);r[p*3]=_.r,r[p*3+1]=_.g,r[p*3+2]=_.b,a[p]=f.size,o[p]=f.phase,l[p]=f.seed,this.fiberPaletteIndices[p]=f.palette});let h=new ut;h.setAttribute("position",new Wt(s,3)),h.setAttribute("color",new Wt(r,3)),h.setAttribute("aSize",new Wt(a,1)),h.setAttribute("aPhase",new Wt(o,1)),h.setAttribute("aSeed",new Wt(l,1));let u=new dt({uniforms:{uTime:{value:0},uPointScale:{value:1e3},uDensity:{value:1}},vertexShader:`
        attribute float aSize;
        attribute float aPhase;
        attribute float aSeed;
        uniform float uTime;
        uniform float uPointScale;
        uniform float uDensity;
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          float present = step(aSeed, uDensity);
          float tw = 0.62 + 0.38 * sin(uTime * 1.45 + aPhase * 6.2831);
          gl_PointSize = aSize * uPointScale / max(1.0, -mv.z) * (1.25 + 0.55 * tw) * present;
          vColor = color;
          vTwinkle = tw;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          vec2 uv = abs(gl_PointCoord - .5);
          float d = length(uv)*1.58;
          float a = 1.-smoothstep(.015,.5,d);
          a = pow(a, 1.15) + .31 * pow(vTwinkle, 4.) * exp(-80.*min(uv.x,uv.y)-5.*d);
          gl_FragColor = vec4(vColor * (.65 + vTwinkle * .66), a * 0.95);
        }
      `,transparent:!0,depthWrite:!1,vertexColors:!0,blending:Si}),d=new bi(h,u);d.frustumCulled=!1,d.renderOrder=4,this.treeGroup.add(d),this.fairyLights=d,this.fairyMaterial=u}_createFillerBaubles(){let e=this.gen,t=Jr[0].ornaments,i=34,s=new Gi(1,22,16),r=new Vi({roughness:.16,metalness:.18,clearcoat:.85,clearcoatRoughness:.1,sheen:.6,sheenRoughness:.3,sheenColor:Ai("#ffe1ec"),envMapIntensity:1}),a=new ss(s,r,i);a.frustumCulled=!1;let o=new kt;this.fillerOrnaments=[];for(let d=0;d<i;d+=1){let f=.1+e()*.8,p=e()*bn,_=.29+e()*.11,m=Hs(f,p,_),g=.05+e()*.06;o.position.copy(m.position),o.scale.setScalar(g),o.updateMatrix(),a.setMatrixAt(d,o.matrix),a.setColorAt(d,Ai(t[Math.floor(e()*t.length)])),this.fillerOrnaments.push({palette:Math.floor(e()*t.length),color:t[0]})}a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),this.treeGroup.add(a),this.fillerMesh=a;let l=26,c=new Gi(1,18,12),h=new Bt({color:"#edc07d",metalness:1,roughness:.2,envMapIntensity:1.6}),u=new ss(c,h,l);u.frustumCulled=!1;for(let d=0;d<l;d+=1){let f=.11+e()*.8,p=e()*bn,_=Hs(f,p,.33+e()*.11);o.position.copy(_.position),o.scale.setScalar(.028+e()*.032),o.updateMatrix(),u.setMatrixAt(d,o.matrix)}u.instanceMatrix.needsUpdate=!0,this.goldMesh=u,this.treeGroup.add(u)}_addHero(e,t,{parent:i=this.treeGroup,hitRadius:s=.3,glowScale:r=.9,glowColor:a="#ff7fae",glowOpacity:o=.4,label:l="",kind:c="ornament",bob:h=!0,visible:u=!0,baseScale:d=1}={}){i.add(t);let f=new ye(new Gi(s,14,10),new mn({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}));t.add(f);let p=new Pr({map:this.glowTexture,color:a,transparent:!0,opacity:o,blending:Si,depthWrite:!1,depthTest:!0}),_=new ka(p);_.scale.setScalar(r),_.renderOrder=2,t.add(_),t.visible=u;let m={id:e,group:t,hit:f,glow:_,label:l,kind:c,bob:h,visible:u,baseScale:d,baseGlowOpacity:o,baseGlowColor:new Pe(a),hover:0,phase:this.gen()*bn,basePosition:t.position.clone(),baseRotation:t.rotation.clone(),appear:u?1:0,found:!1};return this.heroItems.set(e,m),this.hitList.push(f),f.userData.hotspotId=e,m}_createHeroObjects(){this.gilt=new Bt({color:"#ffbe5c",metalness:.86,roughness:.19,envMapIntensity:2.6,emissive:"#8a4108",emissiveIntensity:.12,side:Qt}),this._createHeroStar(),T1.forEach((e,t)=>this._createHeroBall(t,e)),this._createHeroHeart(),this._createHeroGlobe(),this._createHeroLightBall(),E1.forEach((e,t)=>this._createHeroGift(t,e)),this._createHeroBell(),this._createHeroEnvelope()}_foil(e,t,i=!1){let s=document.createElement("canvas");s.width=1024,s.height=512;let r=s.getContext("2d");r.fillStyle=t,r.fillRect(0,0,1024,512),r.fillStyle=r.strokeStyle="#ffcd7b",r.lineWidth=5;function a(u,d,f){r.beginPath();for(let p=0;p<8;p++){let _=p*Math.PI/4,m=p%2?f*.24:f;r.lineTo(u+Math.cos(_)*m,d+Math.sin(_)*m)}r.fill()}if(i){for(let u of[100,111,401,412])r.fillRect(0,u,1024,5);for(let u of[125,387])for(let d=0;d<1024;d+=128)r.beginPath(),r.arc(d+64,u,64,u<256?0:Math.PI,u<256?Math.PI:bn),r.stroke(),a(d,u<256?180:332,25);for(let u=64;u<1024;u+=128)a(u,256,58),a(u-64,256,12)}else for(let u=32;u<512;u+=64)for(let d=u%128+32;d<=1024;d+=128)a(d,u,14);let o=document.createElement("canvas");o.width=1024,o.height=512;let l=o.getContext("2d"),c=r.getImageData(0,0,1024,512),h=parseInt(t.slice(1),16);for(let u=0;u<c.data.length;u+=4){let d=Math.abs(c.data[u+2]-(h&255))>10;c.data[u]=d?240:24,c.data[u+1]=d?88:255,c.data[u+2]=d?255:i?108:12}l.putImageData(c,0,0),e.color.set("#ffffff"),e.map=new Ps(s),e.map.colorSpace=ni,e.metalnessMap=e.roughnessMap=new Ps(o),e.bumpMap=e.metalnessMap,e.bumpScale=7e-4,e.metalness=.86,e.roughness=i?.22:.56}_thread(e){let{x:t,z:i}=e.position,s=new D(-t,0,-i).normalize(),r=new Is([new D(0,.18,0),new D(0,.34,0),s.clone().multiplyScalar(.24).setY(.43),s.multiplyScalar(.75).setY(.47)]);e.add(new ye(new Fr(r,12,.005,6),this.gilt))}_createHeroStar(){let e=new St;e.position.set(0,Kr.starY,0);let t=new St;e.add(t);let i=[],s=[],r=(p,_,m)=>{let g=Math.PI/2+p*bn/10,v=(p%2?.154:.365)*_;return[v*Math.cos(g),v*Math.sin(g),m]},a=[[1,0],[.965,.023],[.89,.016],[.865,.029],[.84,.026],[.38,.113],[.36,.122],[0,.177]];for(let p of[1,-1])for(let _=0;_<10;_++)for(let m=1;m<a.length;m++){let g=(x,y)=>r(x,a[y][0],p*a[y][1]),v=g(_,m-1),M=g(_+1,m-1),b=g(_+1,m),E=g(_,m);i.push(...v,...M,...b,...v,...b,...E);let T=new Pe(m%2?_%2?"#ffb542":"#ffdf8d":"#b2631e");for(let x=0;x<6;x++)s.push(...T.toArray())}let o=new ut;o.setAttribute("position",new Be(i,3)),o.setAttribute("color",new Be(s,3)),o.computeVertexNormals();let l=this.gilt.clone();l.vertexColors=!0,l.color.set("#ffffff"),l.emissive.set("#9c500b");let c=new ye(o,l);t.add(c);let h=new ye(new Ni(.014,.042,.3,12),this.gilt);h.position.y=-.28,e.add(h);let u=new ye(new Ti(.061,.008,8,36),this.gilt);u.position.z=.16;let d=new ye(new as(.057),new Bt({color:"#db164d",metalness:.47,roughness:.11}));d.position.z=.173,c.add(u,d);let f=this._addHero("star",e,{hitRadius:.46,glowScale:1.4,glowColor:"#ffc78e",glowOpacity:.23,label:"\u8BB8\u613F\u661F",kind:"star",bob:!1,baseScale:1});f.mesh=c,f.starGroup=t,f.material=l,f.halo=u,f.halo2=d}_createHeroBall(e,{t,angle:i}){let s=new St,r=Hs(t,i,.52);s.position.copy(r.position);let a=new Gi(.17,32,24),o=new Vi({color:"#ffe0e9",roughness:.11,metalness:.05,clearcoat:1,clearcoatRoughness:.06,sheen:1,sheenRoughness:.28,sheenColor:Ai("#ffd5e3"),emissive:Ai("#ff4a87"),emissiveIntensity:.22,iridescence:.45,envMapIntensity:1.45});this._foil(o,["#97133e","#ffb7c3","#a2194a","#543262","#972338","#ffadbe"][e%6],!0),this._thread(s);let l=new ye(a,o);s.add(l);let c=new Bt({color:"#e8b76e",metalness:1,roughness:.22,envMapIntensity:1.5}),h=new ye(new Ni(.035,.052,.055,18),c);h.position.y=.197,s.add(h);let u=new ye(new Ti(.026,.008,8,22),c);u.position.y=.238,s.add(u);let d=this._addHero(`ball-${e}`,s,{hitRadius:.27,glowScale:.96,glowColor:"#ff88b7",glowOpacity:.3,label:`\u8BB8\u613F\u7403 ${e+1}`,kind:"ball",bob:!0});d.mesh=l,d.material=o,d.index=e}_createHeroHeart(){let e=new St,t=Hs(.3,.9,.56);e.position.copy(t.position);let i=new St;i.quaternion.setFromUnitVectors(new D(0,0,1),t.normal),e.add(i);let s=new Vi({color:"#ff6f9f",roughness:.12,metalness:.12,clearcoat:1,clearcoatRoughness:.06,emissive:Ai("#a50f43"),emissiveIntensity:.45,sheen:.8,sheenColor:Ai("#ffd3e2"),envMapIntensity:1.6});this._thread(e);let r=[],a=[],o=24,l=64;for(let _=0;_<=o;_++){let m=Math.PI*_/o;for(let g=0;g<l;g++){let v=g*bn/l,M=16*Math.sin(v)**3,b=13*Math.cos(v)-5*Math.cos(2*v)-2*Math.cos(3*v)-Math.cos(4*v)+2;if(r.push(M*Math.sin(m)*.014,b*Math.sin(m)*.014,Math.cos(m)*.135),_){let E=_*l+g,T=_*l+(g+1)%l;a.push(E,T,T-l,E,T-l,E-l)}}}let c=new ut;c.setAttribute("position",new Be(r,3)),c.setIndex(a),c.computeVertexNormals(),s.side=Qt,s.color.set("#c60b41"),s.metalness=.4;let h=new ye(c,s);i.add(h);let u=[];for(let _=0;_<l;_++)u.push(new D().fromArray(r,3*(l*o/2+_)));i.add(new ye(new Fr(new Is(u,!0),80,.011,8,!0),this.gilt));let d=new Bt({color:"#edc07a",metalness:1,roughness:.22,envMapIntensity:1.5}),f=new ye(new Ti(.026,.008,8,22),d);f.position.y=.235,i.add(f);let p=this._addHero("heart",e,{hitRadius:.27,glowScale:.95,glowColor:"#ff5f98",glowOpacity:.28,label:"\u5FC3\u5F62\u6302\u9970",kind:"heart",bob:!0});p.mesh=h,p.material=s}_createHeroGlobe(){let e=new St,t=Hs(.52,2.6,.56);e.position.copy(t.position),this._thread(e);let i=new ye(new Gi(.18,32,24),new Vi({color:"#fff0f5",roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.3,depthWrite:!1,envMapIntensity:2.2}));e.add(i);let s=new Bt({color:"#e8b772",metalness:1,roughness:.25,envMapIntensity:1.4}),r=new ye(new Ni(.12,.17,.085,28),s);r.position.y=-.175,e.add(r);let a=new ye(new Ti(.115,.012,10,32),s);a.rotation.x=Math.PI/2,a.position.y=-.132,e.add(a);let o=new ye(new Va(.055,.18,12),new Vi({color:"#ff9fc0",roughness:.35,metalness:.05,clearcoat:.8,emissive:Ai("#8f234c"),emissiveIntensity:.35}));o.position.y=-.01,e.add(o);for(let g=1;g<=2;g++){let v=o.clone();v.scale.setScalar(1+g*.25),v.scale.y=.6,v.position.y=-.028*g,e.add(v)}let l=new ye(new Gi(.12,24,12),new Bt({color:"#fff1f3"}));l.scale.y=.32,l.position.y=-.13,e.add(l);let c=new ye(new as(.026),this.gilt);c.position.y=.088,e.add(c);let h=new ut,u=[];for(let g=0;g<26;g+=1){let v=this.gen()*bn,M=Math.acos(2*this.gen()-1),b=.05+this.gen()*.1;u.push(Math.sin(M)*Math.cos(v)*b,Math.cos(M)*b*.9+.02,Math.sin(M)*Math.sin(v)*b)}h.setAttribute("position",new Be(u,3));let d=new Lr({color:"#fff6f8",size:.018,map:this.glowTexture,transparent:!0,depthWrite:!1,blending:Si,opacity:.9}),f=new bi(h,d);e.add(f);let p=new ye(new Gi(.032,16,12),s);p.position.y=.19,e.add(p);let _=new ye(new Ti(.026,.008,8,22),s);_.position.y=.23,e.add(_);let m=this._addHero("globe",e,{hitRadius:.3,glowScale:1,glowColor:"#ff9dc2",glowOpacity:.25,label:"\u96EA\u666F\u7403\u6302\u9970",kind:"globe",bob:!0});m.mesh=i,m.snow=f}_createHeroLightBall(){let e=new St,t=Hs(.8,1.95,.54);e.position.copy(t.position);let i=new Bt({color:"#ffe5c8",roughness:.18,metalness:.1,emissive:Ai("#ffc177"),emissiveIntensity:.035,envMapIntensity:1.4});this._thread(e);let s=new ye(new eo(.117,0),i);e.add(s);let r=new Bt({color:"#edc07a",metalness:1,roughness:.2,envMapIntensity:1.4}),a=new ye(new Ti(.2,.009,8,44),r);a.rotation.set(1.2,.2,.4),e.add(a);let o=new ye(new Ti(.25,.006,8,44),r);o.rotation.set(.3,1.1,.1),e.add(o);let l=new ye(new Ni(.03,.045,.05,16),r);l.position.y=.16,e.add(l);let c=this._addHero("light",e,{hitRadius:.3,glowScale:1.15,glowColor:"#ffd39c",glowOpacity:.38,label:"\u706F\u7403\u6302\u9970",kind:"light",bob:!0});c.mesh=s,c.material=i,c.ringA=a,c.ringB=o}_createHeroGift(e,t){let i=new St,s=Math.cos(t.angle)*t.radius,r=Math.sin(t.angle)*t.radius;i.position.set(s,t.h/2,r),i.rotation.y=Math.PI/2-t.angle+(e-1)*.24;let a=new Vi({color:t.color,roughness:.33,metalness:.1,clearcoat:.85,clearcoatRoughness:.18,sheen:.7,sheenRoughness:.35,sheenColor:Ai("#ffe3ec"),envMapIntensity:1.15});a.clearcoat=.16,a.sheen=.12,a.envMapIntensity=.42,a.roughness=.63;let o=a.clone();this._foil(a,t.color),o.color.set(t.lid);let l=new ye(new yn(t.w,t.h,t.d,3,.016),a),c=l.geometry.attributes.position,h=[];for(let x=0;x<c.count;x++){let y=c.getY(x)/t.h+.5,R=.86-.34*Math.exp(-y*9)-.55*Math.exp((y-1)*16);h.push(R,R,R)}l.geometry.setAttribute("color",new Be(h,3)),a.vertexColors=!0,i.add(l);let u=new St;u.position.y=t.h/2+.022;let d=new ye(new yn(t.w+.035,.085,t.d+.035,3,.012),o);u.add(d);let f=this.gilt.clone();f.color.set(["#ffcc75","#ffc980","#bf204f"][e]),f.metalness=.77,f.side=Qt,f.roughness=.28;let{w:p,d:_,h:m}=t;for(let x of[!1,!0]){let y=x?.044:.008,R=x?.094:m;(x?u:i).add(new ye(new yn(p+y,R,.092,2,.01),f),new ye(new yn(.092,R+.003,_+y,2,.01),f))}let g=new ye(new yn(p+.036,.009,_+.036,2,.004),this.gilt);g.position.y=-.028,u.add(g);let v=new St;v.rotation.y=.25,u.add(v);for(let x of[-1,1]){let y=new Mi(1,1,40,6),R=y.attributes.position;for(let I=0;I<R.count;I++){let N=(R.getX(I)+.5)*bn,L=R.getY(I),B=.5-.5*Math.cos(N);R.setXYZ(I,x*(.22*B+L*L*.018),.084+.063*B+.053*Math.sin(N)+L*L*.03,L*(.045+.092*B)+.024*Math.sin(N))}y.computeVertexNormals(),v.add(new ye(y,f));let A=new Mi(1,1,16,4),P=A.attributes.position;for(let I=0;I<P.count;I++){let N=P.getY(I),L=P.getX(I)+.5,B=L*(.24+.09*Math.abs(N));P.setXYZ(I,x*(.57*B+N*.075),.058+.018*Math.sin(6*L)+.023*L+N*N*.026,.8*B-N*.048)}A.computeVertexNormals(),v.add(new ye(A,f))}let M=new ye(new yn(.083,.085,.103,3,.026),f);M.position.y=.098,v.add(M),i.add(u);let b=new ye(new Mi(t.w*3.35,t.d*3.35),new mn({map:this.shadowTexture,transparent:!0,opacity:.92,depthWrite:!1,toneMapped:!1}));b.rotation.x=-Math.PI/2,b.position.y=-m/2+.011,b.renderOrder=-3;let E=b.clone();E.scale.setScalar(.68),i.add(E),i.add(b);let T=this._addHero(`gift-${e}`,i,{parent:this.world,hitRadius:Math.max(t.w,t.h,t.d)*.65,glowScale:Math.max(t.w,t.h)*2.15,glowColor:e===1?"#ffcf9e":"#ff8eb7",glowOpacity:.06,label:`\u793C\u7269\u76D2 ${e+1}`,kind:"gift",bob:!1});T.lidGroup=u,T.lidBaseY=u.position.y,T.open=0,T.openTarget=0,T.index=e}_createHeroBell(){let i=new St;i.position.set(Math.cos(4.74)*2.32,1.02,Math.sin(4.74)*2.32);let s=this.gilt.clone();s.roughness=.14,s.envMapIntensity=3.2;let r=[[.178,-.116],[.198,-.12],[.205,-.11],[.205,-.099],[.18,-.081],[.154,-.04],[.14,.01],[.128,.119],[.119,.148],[.101,.171],[.073,.191],[.04,.201],[0,.205]].map(([h,u])=>new ee(h,u)),a=new ye(new to(r,64),s);a.rotation.z=.21,i.add(a);for(let[h,u]of[[.203,-.109],[.17,-.068],[.151,-.022],[.134,.097]]){let d=new ye(new Ti(h,.006,8,56),this.gilt);d.position.y=u,d.rotation.x=Math.PI/2,a.add(d)}let o=new ye(new Gi(.053,24,16),s);o.position.y=-.131,a.add(o);let l=new ye(new Ti(.035,.011,8,24),s);l.position.y=.228,a.add(l),this._thread(i);let c=this._addHero("bell",i,{parent:this.world,hitRadius:.32,glowScale:1.2,glowColor:"#ffd098",glowOpacity:.28,label:"\u6811\u540E\u7684\u94C3\u94DB",kind:"bell",bob:!1});c.mesh=a,c.material=s}_createHeroEnvelope(){let i=new St;i.position.set(Math.cos(1.74)*2.68,.86,Math.sin(1.74)*2.68),i.rotation.y=Math.PI/2-1.74;let s=new Vi({color:"#fff2e6",roughness:.72,metalness:0,clearcoat:.15,clearcoatRoughness:.6,sheen:.5,sheenColor:Ai("#ffe2da")}),r=new ye(new yn(.58,.38,.045,4,.022),s);i.add(r);let a=new ji;a.moveTo(-.29,.19),a.lineTo(.29,.19),a.lineTo(0,-.035),a.closePath();let o=new ye(new io(a,12),new Vi({color:"#ffd8dd",roughness:.7,metalness:0,clearcoat:.15,sheen:.5,side:Qt}));o.position.z=.027,i.add(o);let l=new Bt({color:"#a92e51",metalness:.35,roughness:.32,emissive:Ai("#6b0f2b"),emissiveIntensity:.35}),c=new ye(new Ni(.072,.075,.022,28),l);c.rotation.x=Math.PI/2,c.position.set(0,-.075,.048),i.add(c);let h=new ye(new Ds(P1(.038,.017),{depth:.01,bevelEnabled:!1,curveSegments:4}),new Bt({color:"#f1cb89",metalness:1,roughness:.25}));h.position.set(0,-.075,.062),i.add(h);let u=this._addHero("envelope",i,{parent:this.world,hitRadius:.42,glowScale:1.5,glowColor:"#ffe2be",glowOpacity:.3,label:"\u6811\u4E0B\u7684\u4E00\u5C01\u4FE1",kind:"envelope",bob:!0,visible:!1});u.baseScale=0,u.mesh=r}setQuality(e){let t=No[e]||No.high;this.qualityName=No[e]?e:"high",this.quality=t;let i=Math.min(window.devicePixelRatio||1,t.dpr);this.dpr=i,this.renderer&&(this.renderer.setPixelRatio(i),this.composer.setPixelRatio(i)),this.bloomPass&&(this.bloomPass.enabled=t.bloom&&!this.reducedMotion),this.fairyMaterial&&(this.fairyMaterial.uniforms.uDensity.value=t.density),this.width>1&&this.resize(this.width,this.height)}setReducedMotion(e){this.reducedMotion=!!e,this.bloomPass.enabled=this.quality.bloom&&!this.reducedMotion}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t),this.camera.aspect=this.width/this.height;let s=ei.clamp(this.camera.aspect*1.39,.62,1)*(this.camera.aspect<1.15?.8:.79);this.world.scale.set(s*.96,1,s*.96),this.treeGroup.scale.y=this.camera.aspect<1.2?1.046:1.095,this.camera.fov=this.camera.aspect<1.15?this.height<720?38.4:35.2:34,this.camera.updateProjectionMatrix(),this.renderer.setSize(this.width,this.height,!1),this.composer.setSize(this.width,this.height);let a=this.renderer.getDrawingBufferSize(new ee).y/(2*Math.tan(ei.degToRad(this.camera.fov)/2));this.fairyMaterial&&(this.fairyMaterial.uniforms.uPointScale.value=a)}setHover(e){this.hoverId!==e&&(this.hoverId=e)}_isFacingCamera(e){if(e.kind==="star")return!0;e.group.getWorldPosition(this._facingWorld);let t=this._facingWorld.x,i=this._facingWorld.z,s=this.camera.position.x-t,r=this.camera.position.z-i,a=Math.hypot(t,i)*Math.hypot(s,r);return a<1e-6?!0:(t*s+i*r)/a>-.03}pickAt(e,t,i=window.innerWidth,s=window.innerHeight){if(this.scatter>.1)return null;this.ndc.set(e/i*2-1,-(t/s*2-1)),this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(this.ndc,this.camera);let r=null,a=1/0;for(let o of this.heroItems.values()){if(!o.visible||!this._isFacingCamera(o))continue;o.group.updateWorldMatrix(!0,!1);let l=this.raycaster.intersectObject(o.hit,!1);l.length&&l[0].distance<a&&(a=l[0].distance,r=o.id)}return r}getScreenPoint(e){let t=this.heroItems.get(e);if(!t||!t.visible)return null;t.group.getWorldPosition(this.tmpVec);let i=this.tmpVec;i.project(this.camera);let s=(i.x*.5+.5)*this.width,r=(-i.y*.5+.5)*this.height,a=s>-20&&s<this.width+20&&r>-20&&r<this.height+20;return{x:s,y:r,z:i.z,visible:i.z>-1&&i.z<1&&a&&this._isFacingCamera(t)}}getPickableMeta(){return Array.from(this.heroItems.values()).map(e=>({id:e.id,label:e.label,kind:e.kind,visible:e.visible}))}setVisible(e,t){let i=this.heroItems.get(e);i&&(i.visible=!!t,i.group.visible=i.visible,i.kind==="envelope"&&(this._envelopeVisible=i.visible,t||(i.baseScale=0,i.appear=0)))}setBallFound(e,t){let i=this.heroItems.get(`ball-${e}`);i&&(i.found=!!t,i.material.emissive.set(t?"#ffb85e":"#ff4a87"),i.material.emissiveIntensity=t?.65:.22,i.glow.material.color.set(t?"#ffcb88":"#ff88b7"),i.baseGlowOpacity=t?.5:.34)}setGiftOpen(e,t){let i=this.heroItems.get(`gift-${e}`);i&&(i.openTarget=t?1:0)}setEnvelopeVisible(e){if(this.setVisible("envelope",e),e){let t=this.heroItems.get("envelope");t.baseScale=1,t.appear=0}}resetVisuals(){for(let e=0;e<7;e+=1)this.setBallFound(e,!1);for(let e=0;e<3;e+=1)this.setGiftOpen(e,!1);this.setEnvelopeVisible(!1),this.setPalette(0),this._stormUntil=-1,this._storm=0,this._danceUntil=-1,this._crownFlash=0}setPalette(e){let t=(e%Jr.length+Jr.length)%Jr.length;this.paletteIndex=t;let i=Jr[t];if(this._paletteTintTarget.set(i.tint),this.fairyLights){let r=this.fairyLights.geometry.getAttribute("color");for(let a=0;a<r.count;a+=1){let o=Ai(i.lights[this.fiberPaletteIndices[a]]);r.setXYZ(a,o.r,o.g,o.b)}r.needsUpdate=!0}if(this.fillerMesh){for(let r=0;r<this.fillerOrnaments.length;r+=1){let a=this.fillerOrnaments[r].palette;this.fillerMesh.setColorAt(r,Ai(i.ornaments[a%i.ornaments.length]))}this.fillerMesh.instanceColor&&(this.fillerMesh.instanceColor.needsUpdate=!0)}this.keyLight.color.set(i.key),this.fillLight.color.set(i.fill),this.rimLight.color.set(i.rim),this.starLight.color.set(i.lightCore);let s=this.heroItems.get("light");s&&(s.material.emissive.set(i.lightCore),s.material.color.set(i.lightCore),s.glow.material.color.set(i.lightCore))}triggerSnowstorm(){this._stormUntil=this.time+3.8}triggerDance(e=6){this._danceUntil=this.time+e}triggerCrownFlash(){this._crownFlash=1}setGoldSnow(e){this._goldSnow=!!e}get pickableIds(){return Array.from(this.heroItems.keys())}update(e,t){this.time=t;let i=this.time,s=this.quality,r=this.reducedMotion?1:e/(this.dispersed?1.95:3.7);this.scatter=ei.clamp(this.scatter+(this.dispersed?r:-r),0,1);let a=this.dispersed?0:Math.max(this.scatter,1-this.progress);this.heart=ei.smoothstep(a,.51,.69)*(1-ei.smoothstep(a,.77,.97));let o=this.progress*(1-this.scatter);this.festival(i),this._storm+=((i<this._stormUntil?1:0)-this._storm)*(1-Math.exp(-e*2)),this.winter(i,o),this.petals(i,o),this.stand.visible=!0,this.stand.scale.setScalar(Math.max(1e-4,ei.smoothstep(o,.26,.54))),this.wind+=((this.fly&&!this.reducedMotion?1:0)-this.wind)*(1-Math.exp(-e*3)),this.orbit=(this.orbit||0)+e*this.wind*.69,this.silk(i,o),this.charms(i,o),this.fairyLights.visible=o>.53,this.fillerMesh.visible=this.goldMesh.visible=o>.74,this.fairyMaterial&&(this.fairyMaterial.uniforms.uTime.value=i,this.fairyMaterial.uniforms.uDensity.value=s.density,this.fairyMaterial.uniforms.uPointScale.value=this._pointScale||this.fairyMaterial.uniforms.uPointScale.value);let l=i<this._danceUntil,c=this.reducedMotion?0:l?.034:.006;this.treeGroup.rotation.z=Math.sin(i*(l?4.2:.55))*c,this.treeGroup.rotation.x=Math.sin(i*(l?3.3:.37)+.8)*c*.55,this.treeGroup.rotation.y=Math.sin(i*.24)*(this.reducedMotion?0:.008),this.treeGroup.position.y=Math.abs(Math.sin(i*(l?3.1:.42)))*(this.reducedMotion?0:l?.035:.006);let h=1+Math.sin(i*.8)*.06;this.fillLight.intensity=4.5*h,this.starLight.intensity=(3.2+Math.sin(i*1.6)*.45)*(1+this._crownFlash*2.4),this._crownFlash>.001&&(this._crownFlash+=(0-this._crownFlash)*(1-Math.exp(-e*1.35))),this._paletteTint.lerp(this._paletteTintTarget,1-Math.exp(-e*2.4));for(let u of this.heroItems.values()){let d=u.visible;u.kind!=="envelope"&&(u.group.visible=d&&(u.kind==="star"||this._isFacingCamera(u)));let f=d&&this.hoverId===u.id?1:0;u.hover+=(f-u.hover)*(1-Math.exp(-e*10));let p=d?1:0;u.kind==="envelope"&&(p=d?1:0),u.appear+=(p-u.appear)*(1-Math.exp(-e*5.5));let _=u.kind==="envelope"?u.appear:1;u.kind==="envelope"?(u.baseScale=Math.max(1e-4,u.appear),u.group.visible=d&&u.appear>.01):u.baseScale=1;let m=u.bob&&!this.reducedMotion?Math.sin(i*.9+u.phase)*.016:0;u.kind!=="envelope"&&(u.group.position.x=u.basePosition.x,u.group.position.z=u.basePosition.z),u.group.position.y=u.basePosition.y+m+(u.kind==="envelope"?Math.sin(i*.8+u.phase)*.028:0);let g=1+u.hover*.11;u.group.scale.setScalar(Math.max(1e-4,(u.kind==="star"?.66:1)*u.baseScale*_*g*ei.smoothstep(o,u.kind==="star"?.84:.54+.05*u.basePosition.y,u.kind==="star"?1:.78+.034*u.basePosition.y)));let v=1/this.world.scale.x;if(u.group.scale.x*=v,u.group.scale.z*=v,u.kind==="gift"){let E=1-.23*(1-this.world.scale.x);u.group.position.x*=E,u.group.position.z*=E,u.group.scale.multiplyScalar(E),u.group.position.y=u.basePosition.y*u.group.scale.y,u.open+=(u.openTarget-u.open)*(1-Math.exp(-e*7)),u.lidGroup.position.y=u.lidBaseY+u.open*.26+Math.sin(u.open*Math.PI)*.07,u.lidGroup.rotation.z=-u.open*.45,u.lidGroup.rotation.x=u.open*.12,u.group.rotation.y=u.baseRotation.y+u.open*.06}let M=.84+.16*Math.sin(i*1.55+u.phase),b=u.found?1.12:1;if(u.glow.material.opacity=u.baseGlowOpacity*.28*M*b*_*(.72+u.hover*.52),u.kind==="star"){u.starGroup.getWorldPosition(this._starWorld);let E=Math.atan2(this.camera.position.x-this._starWorld.x,this.camera.position.z-this._starWorld.z);u.starGroup.rotation.y=E-this.treeGroup.rotation.y+Math.sin(i*.5)*.08,u.mesh.rotation.z=Math.sin(i*.55)*.025,u.halo.rotation.z=i*.16,u.halo2.rotation.z=-i*.11+.4,u.mesh.material.emissiveIntensity=.085+Math.sin(i*1.3)*.032+this._crownFlash*1.5}u.kind==="light"&&(u.mesh.rotation.y=i*.35,u.ringA.rotation.z=i*.4,u.ringB.rotation.x=i*.32),u.kind==="globe"&&u.snow&&(u.snow.rotation.y=i*.12)}this.fairyLights&&(this.fairyLights.rotation.y=Math.sin(i*.15)*.004)}render(e,t){this.update(e,t),this.composer.render(e)}};var qs=Math.PI*2,Gs=1.24,Vs=1.62,Ws=.58,Xs=1.4,Fo=12,I1=.035,Ym=2.5,L1=.0052,D1=.0034,N1=1.12,Id=34,Zm=.9,Ld=.1,Dd=10,n0=10,s0=100,r0=qs/Fo,F1=.1,U1=1/60,O1=10,$m=5e-4,Cd=.14,k1=.85,Pd=.15,Jm=5.2,Km=7.5,jm=5.5,Qm=1.4,B1=.04,z1=.025,e0=.003,t0=.02,H1=.14,G1=7.5,V1=.002,W1=2,X1=60;function Lt(n,e,t){return n<e?e:n>t?t:n}function i0(n,e=Id){let t,i=e;if(n&&typeof n=="object"){let c=n;Number.isFinite(c.width)&&c.width>0&&Number.isFinite(c.height)&&c.height>0?t=c.width/c.height:t=c.aspect,c.fovDeg!==void 0&&(i=c.fovDeg)}else t=n;let s=Lt(Number.isFinite(t)&&t>0?t:1,Ld,Dd),r=Lt(Number.isFinite(i)?i:Id,n0,s0),a=Math.tan(r*Math.PI/360),o=ps.radiusY/a,l=ps.radiusX*Lt(s*1.39,.62,1)/(a*s);return Math.max(o,l)*N1}function q1(n){if(!Number.isFinite(n))return-1;let e=(n%qs+qs)%qs,t=Math.floor(e/r0);return t>=Fo?Fo-1:t}function Y1(n){let e=n%qs;return e>Math.PI?e-=qs:e<-Math.PI&&(e+=qs),e}function Z1(n){return n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2}function bt(n){return typeof n=="number"&&Number.isFinite(n)}function $1(){return typeof performance<"u"&&typeof performance.now=="function"?performance.now()/1e3:Date.now()/1e3}var _h=class{constructor(e,t={}){let i=t||{},{width:s,height:r,reducedMotion:a=!1,autoRotate:o=!0,onCircle:l=null,initialTheta:c=.16,initialPhi:h=1.46,fovDeg:u}=i;this.camera=e||null,this.target={x:0,y:ps.targetY,z:0};let d=bt(this.camera?.fov)?this.camera.fov:Id,f=u!==void 0,p=Lt(f&&bt(u)?u:d,n0,s0);this.fovDeg=p,this.camera&&f&&this.camera.fov!==p&&(this.camera.fov=p,typeof this.camera.updateProjectionMatrix=="function"&&this.camera.updateProjectionMatrix());let _=bt(s)&&s>0?s:0,m=bt(r)&&r>0?r:0,g;_>0&&m>0?g=_/m:bt(this.camera?.aspect)&&this.camera.aspect>0?(g=this.camera.aspect,_=g,m=1):(g=1,_=1,m=1),this.width=_,this.height=m,this.aspect=Lt(g,Ld,Dd),this.initialTheta=bt(c)?c:.16,this.initialPhi=Lt(bt(h)?h:1.46,Gs,Vs),this.theta=this.initialTheta,this.phi=this.initialPhi,this.baseDistance=i0(this.aspect,this.fovDeg),this.zoomFactor=1,this.radius=this.baseDistance,this.targetRadius=this.baseDistance,this.thetaVel=0,this.phiVel=0,this.dragging=!1,this.idleTime=Ym,this.autoRotating=!1,this.reducedMotion=!!a,this.autoRotateEnabled=!!o,this.onCircle=typeof l=="function"?l:()=>{},this.visitedSectors=new Set,this._circleFired=!1,this._circlePending=!1,this._resetActive=!1,this._resetElapsed=0,this._resetDuration=Zm,this._resetStartTheta=this.theta,this._resetTargetTheta=this.theta,this._resetStartPhi=this.phi,this._resetTargetPhi=this.phi,this._resetStartRadius=this.radius,this._shakeAmount=0,this._shakeTime=0,this._dragSamples=[],this._lastNow=NaN,this._applyCamera()}get circleFired(){return this._circleFired}get circleProgress(){return this.visitedSectors.size/Fo}resize(e,t){let i=bt(e)&&e>0,s=bt(t)&&t>0;i&&(this.width=e),s&&(this.height=t);let r=this.aspect;i&&s?r=this.width/this.height:i&&this.height>0?r=this.width/this.height:s&&this.width>0&&(r=this.width/this.height),this.aspect=Lt(r,Ld,Dd),this.baseDistance=i0(this.aspect,this.fovDeg),this.zoomFactor=Lt(this.zoomFactor,Ws,Xs);let a=this.baseDistance*Ws,o=this.baseDistance*Xs;this.targetRadius=this._resetActive?this.baseDistance:Lt(this.zoomFactor*this.baseDistance,a,o),bt(this.radius)||(this.radius=this.baseDistance),this.radius=Lt(this.radius,a,o),this._applyCamera()}beginDrag(e){this._markInteraction(),!this.dragging&&(this._cancelReset(),this.dragging=!0,this.thetaVel=0,this.phiVel=0,this._dragSamples.length=0,this._dragSamples.push({t:this._time(e),theta:this.theta,phi:this.phi}))}dragBy(e,t,i){let s=bt(e)?e:0,r=bt(t)?t:0;if(s===0&&r===0&&!this.dragging&&!this._resetActive)return;let a=this.theta;this._markInteraction(),this._cancelReset(),this.thetaVel=0,this.phiVel=0,this.theta=bt(this.theta)?this.theta-s*L1:this.initialTheta;let o=bt(this.phi)?this.phi-r*D1:this.initialPhi;this.phi=Lt(o,Gs,Vs),this._recordDragSample(this._time(i)),this._markThetaPath(a,this.theta),this._applyCamera(),this._flushCircle()}endDrag(e){let t=this._time(e);this.dragging=!1,this._markInteraction(),this.thetaVel=0,this.phiVel=0;let i=this._dragSamples,s=i.length?i[i.length-1]:null;if(s&&t>=s.t&&t-s.t<=Cd){let r=null;for(let a=0;a<i.length;a+=1)if(t-i[a].t<=Cd){r=i[a];break}if(r){let a=t-r.t;if(a>=.008){let o=this.reducedMotion?Pd:k1,l=Lt((this.theta-r.theta)/a,-jm,jm),c=Lt((this.phi-r.phi)/a,-Qm,Qm);l*=o,c*=o,Math.abs(l)<B1&&(l=0),Math.abs(c)<z1&&(c=0),this.phi<=Gs+1e-4&&c<0&&(c=0),this.phi>=Vs-1e-4&&c>0&&(c=0),this.thetaVel=l,this.phiVel=c}}}i.length=0}zoomBy(e){if(!bt(e)||e<=0)return;this._markInteraction(),this._cancelReset(),this.zoomFactor=Lt(this.zoomFactor*e,Ws,Xs);let t=this.baseDistance*Ws,i=this.baseDistance*Xs;this.targetRadius=Lt(this.zoomFactor*this.baseDistance,t,i)}setAutoRotate(e){let t=!!e;this.autoRotateEnabled!==t&&(this.autoRotateEnabled=t,t||(this.autoRotating=!1))}resetCircleExploration(){this.visitedSectors.clear(),this._circleFired=!1,this._circlePending=!1}setReducedMotion(e){let t=!!e;this.reducedMotion!==t&&(this.reducedMotion=t,t&&(this._shakeAmount=0,this._shakeTime=0,this.thetaVel*=Pd,this.phiVel*=Pd,this.autoRotating=!1))}reset({immediate:e=!1}={}){if(this.dragging=!1,this.thetaVel=0,this.phiVel=0,this._dragSamples.length=0,this._cancelReset(),this._markInteraction(),this._shakeAmount=0,this._shakeTime=0,this.zoomFactor=1,this.targetRadius=this.baseDistance,e||this.reducedMotion){this.theta=this.initialTheta,this.phi=this.initialPhi,this.radius=this.baseDistance,this._applyCamera();return}this._resetActive=!0,this._resetElapsed=0,this._resetDuration=Zm,this._resetStartTheta=this.theta,this._resetStartPhi=this.phi,this._resetStartRadius=this.radius,this._resetTargetTheta=this.theta+Y1(this.initialTheta-this.theta),this._resetTargetPhi=this.initialPhi}shake(e=.5){this.reducedMotion||!bt(e)||e<=0||(this._shakeAmount<=0&&(this._shakeTime=0),this._shakeAmount=Lt(this._shakeAmount+e,0,W1))}update(e,t){let i=bt(e)?e:NaN,s=i>0?Math.min(i,F1):Number.isFinite(i)?0:U1;this._advanceIdle(s,i,t),this._resetActive?this._advanceReset(s):(this.dragging||this._advanceInertia(s),this._advanceAutoRotate(s),this._advanceZoom(s)),this._advanceShake(s);let r=this.baseDistance*Ws,a=this.baseDistance*Xs;bt(this.radius)||(this.radius=this.baseDistance),bt(this.targetRadius)||(this.targetRadius=this.baseDistance),this.radius=Lt(this.radius,r,a),this.targetRadius=Lt(this.targetRadius,r,a),this._applyCamera(),this._flushCircle()}_cancelReset(){this._resetActive=!1,this._resetElapsed=0}_markInteraction(){this.idleTime=0,this.autoRotating=!1,this._lastNow=NaN}_advanceIdle(e,t,i){let s=bt(i);if(this.dragging){this.idleTime=0,s&&(this._lastNow=i);return}if(this.idleTime+=e,!s)return;let r=this._lastNow;if(this._lastNow=i,!bt(r)||!bt(t)||t<=0||e<=0)return;let a=i-r;if(a<=0)return;let o=a/t>500?a/1e3:a;o>e*1.5&&(this.idleTime+=Math.min(o-e,X1))}_advanceInertia(e){if(this.thetaVel!==0){let t=Math.exp(-Jm*e),i=this.thetaVel*(1-t)/Jm;if(this.thetaVel*=t,Math.abs(this.thetaVel)<e0&&(this.thetaVel=0),i!==0&&Number.isFinite(i)){let s=this.theta;this.theta+=i,this._markThetaPath(s,this.theta)}}if(this.phiVel!==0){let t=Math.exp(-Km*e),i=this.phiVel*(1-t)/Km;if(this.phiVel*=t,Math.abs(this.phiVel)<e0&&(this.phiVel=0),i!==0&&Number.isFinite(i)){let s=Lt(this.phi+i,Gs,Vs);(s<=Gs||s>=Vs)&&(this.phiVel=0),this.phi=s}}}_advanceAutoRotate(e){let t=this.autoRotateEnabled&&!this.reducedMotion&&!this.dragging&&this.idleTime>=Ym&&Math.abs(this.thetaVel)<t0&&Math.abs(this.phiVel)<t0;this.autoRotating=t,t&&e>0&&(this.theta+=I1*e)}_advanceZoom(e){let t=this.baseDistance*Ws,i=this.baseDistance*Xs,s=Lt(this.targetRadius,t,i);if(!bt(this.radius)){this.radius=s;return}let r=s-this.radius;if(Math.abs(r)<=$m){this.radius=s;return}e<=0||(this.radius+=r*(1-Math.exp(-O1*e)),Math.abs(s-this.radius)<=$m&&(this.radius=s))}_advanceReset(e){this._resetElapsed+=e;let t=Lt(this._resetElapsed/this._resetDuration,0,1),i=Z1(t);this.theta=this._resetStartTheta+(this._resetTargetTheta-this._resetStartTheta)*i,this.phi=Lt(this._resetStartPhi+(this._resetTargetPhi-this._resetStartPhi)*i,Gs,Vs),this.zoomFactor=1,this.targetRadius=this.baseDistance,this.radius=this._resetStartRadius+(this.baseDistance-this._resetStartRadius)*i,t>=1&&(this._resetActive=!1,this._resetElapsed=0,this.theta=this.initialTheta,this.phi=this.initialPhi,this.radius=this.baseDistance,this.targetRadius=this.baseDistance,this.zoomFactor=1,this.thetaVel=0,this.phiVel=0)}_advanceShake(e){this._shakeAmount<=0||(this._shakeTime+=e,this._shakeAmount*=Math.exp(-G1*e),this._shakeAmount<V1&&(this._shakeAmount=0,this._shakeTime=0))}_time(e){return bt(e)?e:$1()}_recordDragSample(e){let t=this._dragSamples;for(t.length&&e<t[t.length-1].t&&(t.length=0),t.push({t:e,theta:this.theta,phi:this.phi});t.length>2&&e-t[1].t>Cd;)t.shift()}_markThetaPath(e,t){if(!bt(e)||!bt(t))return;let i=t-e,s=Math.max(1,Math.ceil(Math.abs(i)/(r0*.5)));for(let r=0;r<=s;r+=1)this._markSector(e+i*r/s)}_markSector(e){let t=q1(e);t<0||this.visitedSectors.has(t)||(this.visitedSectors.add(t),this.visitedSectors.size>=Fo&&!this._circleFired&&(this._circleFired=!0,this._circlePending=!0))}_flushCircle(){if(this._circlePending){this._circlePending=!1;try{this.onCircle()}catch(e){typeof console<"u"&&typeof console.error=="function"&&console.error("[ViewController] onCircle callback threw:",e)}}}_applyCamera(){let e=this.camera;if(!e||!e.position||typeof e.position.set!="function")return;let t=this.target,i=bt(this.theta)?this.theta:this.initialTheta,s=bt(this.phi)?Lt(this.phi,Gs,Vs):this.initialPhi,r=bt(this.radius)?this.radius:this.baseDistance;r=Lt(r,this.baseDistance*Ws,this.baseDistance*Xs);let a=Math.sin(s),o=t.x+r*a*Math.sin(i),l=t.y+r*Math.cos(s),c=t.z+r*a*Math.cos(i);if(this._shakeAmount>0){let h=this._shakeAmount*H1,u=this._shakeTime,d=h*(Math.sin(u*47)+.55*Math.sin(u*71))/1.55,f=h*.78*(Math.sin(u*53)+.5*Math.sin(u*83))/1.5;o+=d,l+=f}e.position.set(o,l,c),typeof e.lookAt=="function"&&e.lookAt(t.x,t.y,t.z)}};var Rt=Math.PI*2,se=Object.freeze({rose:"#ff8db9",blush:"#ffc2d7",pale:"#ffe4ee",gold:"#f3c98d",ivory:"#fff3e8"}),Nd=700,a0=.1,o0=1,jr=2,Qr=3,J1=4,h0=5,l0=6,Fd=7,K1=Object.freeze([se.rose,se.blush,se.pale,se.rose,se.blush]),j1=Object.freeze([se.gold,se.gold,se.ivory,se.blush,se.rose,se.gold,se.ivory,se.rose]),Q1=Object.freeze([se.rose,se.blush,se.pale,se.blush,se.gold,se.rose,se.ivory,se.pale]),eM=Object.freeze([se.gold,se.ivory,se.rose,se.blush,se.gold,se.pale,se.rose,se.ivory]),tM=Object.freeze([se.ivory,se.gold,se.ivory,se.blush,se.gold,se.pale]),iM=Object.freeze([se.gold,se.ivory,se.blush,se.pale,se.rose,se.gold,se.ivory]),nM=Object.freeze([se.gold,se.gold,se.gold,se.ivory,se.gold,se.ivory,se.blush,se.pale,se.gold,se.rose]),sM=Object.freeze([se.rose,se.rose,se.blush,se.pale,se.rose,se.blush,se.ivory,se.gold,se.rose]),rM=Object.freeze([se.rose,se.rose,se.blush,se.pale,se.ivory,se.rose,se.blush,se.gold,se.gold]),aM=Object.freeze({gold:se.gold,champagne:se.gold,pink:se.rose,rose:se.rose,blush:se.blush,pale:se.pale,ivory:se.ivory,cream:se.ivory,white:se.ivory});function Te(n,e){return n+Math.random()*(e-n)}function Xn(n){return n[Math.random()*n.length|0]}function Oo(n){return n<=0?0:n>=1?1:n*n*(3-2*n)}function c0(n,e,t,i){if(n<=0||n>=e)return 0;let s=1;if(t>0&&n<t&&(s=Oo(n/t)),i>0){let r=e-n;r<i&&(s*=Oo(r/i))}return s}function ai(n,e){if(n==null)return e;let t=Number(n);return Number.isFinite(t)?t:e}function Uo(n,e,t){if(n==null||n==="")return e;let i=Math.floor(Number(n));return Number.isFinite(i)?i<=0?0:Math.min(t,i):e}function oM(n,e){if(typeof n!="string")return e;let t=n.trim();return t?aM[t.toLowerCase()]||t:e}function Ud(){return typeof window<"u"&&Number.isFinite(window.innerWidth)?window.innerWidth:0}function Od(){return typeof window<"u"&&Number.isFinite(window.innerHeight)?window.innerHeight:0}function kd(){return typeof window<"u"&&Number.isFinite(window.devicePixelRatio)&&window.devicePixelRatio>0?window.devicePixelRatio:1}function lM(){if(typeof window>"u"||typeof window.matchMedia!="function")return!1;try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function cM(n){n.beginPath(),n.moveTo(0,.62),n.bezierCurveTo(-1.05,-.05,-.74,-1.12,0,-.5),n.bezierCurveTo(.74,-1.12,1.05,-.05,0,.62),n.closePath()}function hM(n){n.beginPath(),n.moveTo(0,-1),n.quadraticCurveTo(.16,-.16,1,0),n.quadraticCurveTo(.16,.16,0,1),n.quadraticCurveTo(-.16,.16,-1,0),n.quadraticCurveTo(-.16,-.16,0,-1),n.closePath()}function uM(n){n.beginPath(),n.moveTo(0,-1),n.bezierCurveTo(.76,-.62,.88,.34,0,.94),n.bezierCurveTo(-.88,.34,-.76,-.62,0,-1),n.closePath()}function dM(n){n.beginPath(),n.moveTo(-1,-.42),n.quadraticCurveTo(0,-.62,1,-.42),n.lineTo(1,.42),n.quadraticCurveTo(0,.62,-1,.42),n.closePath()}function fM(n,e,t){let i=e.get(t);return i||(e.size>=32&&e.clear(),i=n.createRadialGradient(0,0,0,0,0,1),i.addColorStop(0,t),i.addColorStop(.3,t),i.addColorStop(1,"rgba(0, 0, 0, 0)"),e.set(t,i)),i}function ko(n,e,t,i,s,r,a){s<=.05||a<=.004||(n.save(),n.translate(t,i),n.scale(s,s),n.globalAlpha=a,n.fillStyle=fM(n,e,r),n.beginPath(),n.arc(0,0,1,0,Rt),n.fill(),n.restore())}function pM(){return{alive:!1,type:Qr,variant:0,x:0,y:0,vx:0,vy:0,gravity:0,drag:0,rot:0,vr:0,flip:0,flipRate:0,wobbleAmp:0,wobbleFreq:0,wobblePhase:0,size:1,age:0,life:1,fadeIn:.12,fadeOut:.5,delay:0,color:se.ivory,alpha:1,additive:!0,twinkleFreq:0,twinklePhase:0,streak:0,x0:0,y0:0,cx:0,cy:0,x1:0,y1:0,duration:1,tail:.2}}function mM(n){return n.alive=!0,n.type=Qr,n.variant=0,n.x=0,n.y=0,n.vx=0,n.vy=0,n.gravity=0,n.drag=0,n.rot=0,n.vr=0,n.flip=0,n.flipRate=0,n.wobbleAmp=0,n.wobbleFreq=0,n.wobblePhase=0,n.size=1,n.age=0,n.life=1,n.fadeIn=.12,n.fadeOut=.5,n.delay=0,n.color=se.ivory,n.alpha=1,n.additive=!0,n.twinkleFreq=0,n.twinklePhase=0,n.streak=0,n.x0=0,n.y0=0,n.cx=0,n.cy=0,n.x1=0,n.y1=0,n.duration=1,n.tail=.2,n}function Bd(n,e,t,i,s,r,a,o){s<=.05||o<=.004||(ko(n,e,t,i,s*2.55,a,o*.19),ko(n,e,t,i,s*1.38,a,o*.1),n.save(),n.translate(t,i),n.rotate(r),n.scale(s,s),n.globalAlpha=o,n.fillStyle=a,hM(n),n.fill(),n.globalAlpha=o*.9,n.fillStyle=se.ivory,n.beginPath(),n.arc(0,0,.24,0,Rt),n.fill(),n.restore())}function gM(n,e,t,i){let s=Oo(Math.min(1,e.age/.26)),r=e.size*(.5+.5*s)*(.92+.14*i),a=e.rot+Math.sin(e.age*e.wobbleFreq*.72+e.wobblePhase)*.17;n.save(),n.translate(e.x,e.y),n.rotate(a),n.scale(r,r),n.globalAlpha=t*.97,n.fillStyle=e.color,cM(n),n.fill(),n.globalAlpha=t*.55,n.fillStyle=se.ivory,n.beginPath(),n.ellipse(-.4,-.44,.2,.1,-.62,0,Rt),n.fill(),n.restore()}function _M(n,e,t,i){let s=Oo(Math.min(1,e.age/.18)),a=.24+.76*Math.abs(Math.cos(e.flip)),o=e.size*(.55+.45*s)*(1-.1*i*i);n.save(),n.translate(e.x,e.y),n.rotate(e.rot),n.scale(o*a,o),n.globalAlpha=t,n.fillStyle=e.color,e.type===h0?(dM(n),n.fill(),n.globalAlpha=t*.42,n.strokeStyle=se.ivory,n.lineWidth=.16,n.beginPath(),n.moveTo(-.86,-.07),n.quadraticCurveTo(0,.1,.86,-.07),n.stroke()):(uM(n),n.fill(),n.globalAlpha=t*.34,n.fillStyle=se.ivory,n.beginPath(),n.ellipse(-.2,-.34,.22,.1,-.72,0,Rt),n.fill()),n.restore()}function xM(n,e,t,i,s){let r=1,a=t.twinkleFreq>0;a&&(r=.5+.5*Math.sin(t.age*t.twinkleFreq+t.twinklePhase));let o=i*(a?.4+.6*r:1)*(.74+.26*(1-s)),l=t.size*(a?.58+.52*r:.86+.14*(1-s));Bd(n,e,t.x,t.y,l,t.rot,t.color,o)}function vM(n,e,t,i,s){let r=t.twinkleFreq>0,a=r?.5+.5*Math.sin(t.age*t.twinkleFreq+t.twinklePhase):1,o=i*(r?.36+.64*a:1),l=t.size*(r?.6+.52*a:.72+.28*(1-s));if(!(l<.15||o<=.004)){if(ko(n,e,t.x,t.y,l*3.5,t.color,o*.29),ko(n,e,t.x,t.y,l*1.75,t.color,o*.14),t.streak>0){let c=t.x-t.vx*t.streak,h=t.y-t.vy*t.streak;n.strokeStyle=t.color,n.globalAlpha=o*.72,n.lineWidth=Math.max(.7,l*1.05),n.beginPath(),n.moveTo(t.x,t.y),n.lineTo(c,h),n.stroke(),n.strokeStyle=se.ivory,n.globalAlpha=o*.5,n.lineWidth=Math.max(.45,l*.42),n.beginPath(),n.moveTo(t.x,t.y),n.lineTo(c,h),n.stroke()}n.globalAlpha=o,n.fillStyle=t.color,n.beginPath(),n.arc(t.x,t.y,l,0,Rt),n.fill(),n.globalAlpha=o*.9,n.fillStyle=se.ivory,n.beginPath(),n.arc(t.x,t.y,l*.46,0,Rt),n.fill()}}function yM(n,e,t){let i=Math.min(1,t.age/t.life);if(i<0)return;let s=Math.min(1,t.age/.055),r=Math.pow(1-i,2.2),a=s*r*(t.alpha>0?t.alpha:1);if(a<=.004)return;let o=1-Math.pow(1-Math.min(1,i*1.35),3),l=t.size*(.3+.7*o),c=n.createRadialGradient(t.x,t.y,0,t.x,t.y,l);t.variant===0?(c.addColorStop(0,"rgba(255, 243, 232, 0.68)"),c.addColorStop(.18,"rgba(255, 238, 224, 0.36)"),c.addColorStop(.42,"rgba(243, 201, 141, 0.2)"),c.addColorStop(.68,"rgba(255, 194, 215, 0.08)"),c.addColorStop(.86,"rgba(255, 141, 185, 0.03)"),c.addColorStop(1,"rgba(255, 141, 185, 0)")):(c.addColorStop(0,"rgba(255, 243, 232, 0.7)"),c.addColorStop(.18,"rgba(255, 230, 240, 0.36)"),c.addColorStop(.42,"rgba(255, 141, 185, 0.19)"),c.addColorStop(.68,"rgba(255, 194, 215, 0.08)"),c.addColorStop(.86,"rgba(255, 141, 185, 0.03)"),c.addColorStop(1,"rgba(255, 141, 185, 0)")),n.globalAlpha=a,n.fillStyle=c,n.beginPath(),n.arc(t.x,t.y,l,0,Rt),n.fill();let h=t.size*.19*(.6+.4*a);Bd(n,e,t.x,t.y,h,t.age*1.6,se.ivory,a*.9)}function bM(n,e,t){let i=t.duration>0?t.duration:1,s=t.tail>0?t.tail:.2,r=t.age;if(r<0)return;let a=t.fadeIn>0?Math.min(1,r/t.fadeIn):1,o=1;r>i&&(o=1-Oo(Math.min(1,(r-i)/s)));let l=a*o;if(l<=.004)return;let c=Math.min(1,r/i),h=Math.max(0,(r-s)/i);if(c-h<.002)return;let u=t.x0,d=t.y0,f=t.cx,p=t.cy,_=t.x1,m=t.y1,g=t.size>0?t.size:1,v=8,M=0,b=0;for(let R=1;R<=v;R++){let A=R/v,P=h+(c-h)*A,I=1-P,N=I*I*u+2*I*P*f+P*P*_,L=I*I*d+2*I*P*p+P*P*m;if(R===1){let V=1-h;M=V*V*u+2*V*h*f+h*h*_,b=V*V*d+2*V*h*p+h*h*m}let B=Math.pow(A,1.7);n.strokeStyle=se.gold,n.globalAlpha=l*B*.3,n.lineWidth=(1+4.4*A)*g,n.beginPath(),n.moveTo(M,b),n.lineTo(N,L),n.stroke(),n.strokeStyle=A<.42?se.blush:A<.74?se.pale:se.ivory,n.globalAlpha=l*B,n.lineWidth=(.7+1.8*A)*g,n.beginPath(),n.moveTo(M,b),n.lineTo(N,L),n.stroke(),M=N,b=L}let E=1-c,T=E*E*u+2*E*c*f+c*c*_,x=E*E*d+2*E*c*p+c*c*m,y=.88+.12*Math.sin(r*22);ko(n,e,T,x,23*g*y,se.gold,l*.28),Bd(n,e,T,x,8.8*g*y,r*1.4,se.ivory,l)}var xh=class{constructor(e,t={}){if(!e||typeof e.getContext!="function")throw new TypeError("ParticleFX needs a canvas element.");let i=e.getContext("2d");if(!i)throw new Error("ParticleFX could not acquire a 2D canvas context.");this.canvas=e,this.ctx=i,this.particles=[],this.reducedMotion=t.reducedMotion!==void 0?!!t.reducedMotion:lM(),this.width=0,this.height=0,this.dpr=1,this._pool=[],this._cursor=0,this._dirty=!1,this._tone=0,this._bw=0,this._bh=0,this._sx=1,this._sy=1,this._glowCache=new Map,e.style&&(e.style.position||(e.style.position="fixed"),e.style.top||(e.style.top="0"),e.style.left||(e.style.left="0"),e.style.display||(e.style.display="block"),e.style.pointerEvents="none"),typeof e.setAttribute=="function"&&!(typeof e.hasAttribute=="function"&&e.hasAttribute("aria-hidden"))&&e.setAttribute("aria-hidden","true");let s=Ud()||e.clientWidth||1,r=Od()||e.clientHeight||1;this.resize(s,r,kd())}get activeCount(){return this.particles.length}resize(e,t,i=kd()){let s=Number(e),r=Number(t),a=Math.max(1,Math.round(Number.isFinite(s)&&s>0?s:Ud()||this.width||1)),o=Math.max(1,Math.round(Number.isFinite(r)&&r>0?r:Od()||this.height||1)),l=Number(i),c=Math.max(.5,Math.min(4,Number.isFinite(l)&&l>0?l:kd())),h=this.canvas,u=Math.max(1,Math.round(a*c)),d=Math.max(1,Math.round(o*c)),f=this._bw!==u||this._bh!==d||h.width!==u||h.height!==d;if(this.width=a,this.height=o,this.dpr=c,this._bw=u,this._bh=d,this._sx=u/a,this._sy=d/o,h.style){let _=`${a}px`,m=`${o}px`;h.style.width!==_&&(h.style.width=_),h.style.height!==m&&(h.style.height=m)}f&&(h.width=u,h.height=d,this._dirty=!1);let p=this.ctx;p.setTransform(this._sx,0,0,this._sy,0,0),p.lineCap="round",p.lineJoin="round",p.globalAlpha=1,p.globalCompositeOperation="source-over"}setReducedMotion(e){this.reducedMotion=!!e}clear(){let e=this.particles,t=this._pool;for(let i=0;i<e.length;i++){let s=e[i];s.alive=!1,t.length<Nd&&t.push(s)}e.length=0,this._cursor=0,this._wipe(),this._dirty=!1}update(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return;let i=t>.5?t/1e3:t;i>a0&&(i=a0);let s=this.particles;if(s.length===0)return;for(let a=0;a<s.length;a++){let o=s[a];if(o.age+=i,o.age<0)continue;if(o.type===Fd){o.age>=o.life&&(o.alive=!1);continue}if(o.age>=o.life){o.alive=!1;continue}if(o.drag>0){let c=Math.exp(-o.drag*i);o.vx*=c,o.vy*=c}o.gravity!==0&&(o.vy+=o.gravity*i);let l=o.vx;o.wobbleAmp!==0&&(l+=Math.sin(o.age*o.wobbleFreq+o.wobblePhase)*o.wobbleAmp),o.x+=l*i,o.y+=o.vy*i,o.vr!==0&&(o.rot+=o.vr*i),o.flipRate!==0&&(o.flip+=o.flipRate*i)}let r=0;for(let a=0;a<s.length;a++){let o=s[a];o.alive?(r!==a&&(s[r]=o),r++):this._pool.length<Nd&&this._pool.push(o)}s.length=r}render(){let e=this.particles,t=this.ctx;if(e.length===0){this._dirty&&(this._wipe(),this._dirty=!1);return}this._wipe();let i=this.width,s=this.height,r=110,a=this._glowCache,o=!1;t.globalCompositeOperation="source-over";for(let l=0;l<e.length;l++){let c=e[l];if(c.additive||c.age<0||c.x<-r||c.x>i+r||c.y<-r||c.y>s+r)continue;let h=c0(c.age,c.life,c.fadeIn,c.fadeOut);if(h<=.004)continue;let u=c.age/c.life;c.type===o0?gM(t,c,h,u):_M(t,c,h,u),o=!0}t.globalCompositeOperation="lighter";for(let l=0;l<e.length;l++){let c=e[l];if(!c.additive||c.age<0)continue;if(c.type===Fd){c.age<c.life&&(bM(t,a,c),o=!0);continue}if(c.type===l0){c.age<c.life&&(yM(t,a,c),o=!0);continue}if(c.x<-r||c.x>i+r||c.y<-r||c.y>s+r)continue;let h=c0(c.age,c.life,c.fadeIn,c.fadeOut);if(h<=.004)continue;let u=c.age/c.life;c.type===jr?xM(t,a,c,h,u):vM(t,a,c,h,u),o=!0}t.globalCompositeOperation="source-over",t.globalAlpha=1,this._dirty=o}hearts({x:e,y:t,count:i,spread:s}={}){let r=Uo(i,14,60);if(r<=0)return 0;let a=this._scaledCount(r),o=ai(e,this.width*.5),l=ai(t,this.height*.56),c=Math.max(0,ai(s,86)),h=this.reducedMotion?.82:1;for(let u=0;u<a;u++){let d=this._fresh();d.type=o0,d.additive=!1;let f=Math.random()*Rt,p=Math.sqrt(Math.random());d.x=o+Math.cos(f)*p*c*.62,d.y=l+Math.sin(f)*p*c*.34+8,d.vx=Te(-22,22)+(d.x-o)*.16,d.vy=-Te(54,122)*h,d.gravity=-9,d.drag=.7,d.rot=Te(-.26,.26),d.vr=Te(-.25,.25),d.wobbleAmp=Te(10,34)*h,d.wobbleFreq=Te(1.1,2.2),d.wobblePhase=Math.random()*Rt,d.size=Te(6.6,13.2),d.life=Te(1.9,3),d.fadeIn=.22,d.fadeOut=.86,d.delay=Math.random()*.12,d.age=-d.delay,d.color=Xn(K1)}return a}sparkles({x:e,y:t,count:i,color:s,spread:r}={}){let a=Uo(i,12,48);if(a<=0)return 0;let o=this._scaledCount(a),l=ai(e,this.width*.5),c=ai(t,this.height*.5),h=Math.max(0,ai(r,34)),u=oM(s,null),d=this.reducedMotion?.82:1;for(let f=0;f<o;f++){let p=this._fresh();p.additive=!0;let _=Math.random()*Rt,m=(.18+.82*Math.sqrt(Math.random()))*h;p.x=l+Math.cos(_)*m,p.y=c+Math.sin(_)*m*.82;let g=Te(16,80)*d;p.vx=Math.cos(_)*g+Te(-8,8),p.vy=Math.sin(_)*g-Te(4,20)*d,p.gravity=-8,p.drag=2.4,p.rot=Math.random()*Rt,p.vr=Te(-.9,.9),p.color=u||Xn(j1),p.life=Te(1.3,2.3),p.fadeIn=.09,p.fadeOut=.6,p.delay=Math.random()*.24,p.age=-p.delay,f%4===3?(p.type=Qr,p.size=Te(1.1,2.4),p.twinkleFreq=Te(7,14),p.twinklePhase=Math.random()*Rt):(p.type=jr,p.size=Te(3.6,9.2),p.twinkleFreq=Te(6,13),p.twinklePhase=Math.random()*Rt)}return o}confetti({x:e,y:t,count:i}={}){let s=Uo(i,30,90);if(s<=0)return 0;let r=this._scaledCount(s),a=ai(e,this.width*.5),o=ai(t,this.height*.28),l=this.reducedMotion?.82:1;for(let c=0;c<r;c++){let h=this._fresh(),u=Math.random()<.42;h.type=u?h0:J1,h.variant=u?1:0,h.additive=!1,h.x=a+Te(-56,56),h.y=o+Te(-20,12),h.vx=Te(-150,150)*l,h.vy=-Te(85,225)*l,h.gravity=Te(104,162),h.drag=Te(.86,1.24),h.rot=Math.random()*Rt,h.vr=Te(-1.7,1.7),h.flip=Math.random()*Rt,h.flipRate=Te(2.8,6.2),h.wobbleAmp=Te(26,74)*l,h.wobbleFreq=Te(2.2,4.8),h.wobblePhase=Math.random()*Rt,h.size=u?Te(6.4,10.8):Te(4.8,8.8),h.life=Te(2.4,3.25),h.fadeIn=.12,h.fadeOut=.8,h.delay=Math.random()*.14,h.age=-h.delay,h.color=Xn(u?eM:Q1)}return r}shootingStar({fromX:e,fromY:t,toX:i,toY:s,duration:r}={}){let a=this.width||Ud()||1,o=this.height||Od()||1,l=ai(e,a*.84),c=ai(t,o*.12),h=ai(i,a*.44),u=ai(s,o*.44),d=h-l,f=u-c,p=Math.hypot(d,f);p<24&&(h=l+120,u=c+78,d=h-l,f=u-c,p=Math.hypot(d,f));let _=-f/p,m=d/p;m>0&&(_=-_,m=-m);let g=Math.min(p*.25,150)*(this.reducedMotion?.78:1),v=(l+h)*.5+_*g,M=(c+u)*.5+m*g,b=r===void 0?p/560:Number(r),E=Number.isFinite(b)?b:p/560;E=Math.max(.65,Math.min(2,E)),this.reducedMotion&&(E*=1.18),E>2.2&&(E=2.2);let T=Math.min(.46,E*.36),x=0,y=this._fresh();y.type=Fd,y.additive=!0,y.x0=l,y.y0=c,y.cx=v,y.cy=M,y.x1=h,y.y1=u,y.x=h,y.y=u,y.duration=E,y.tail=T,y.life=E+T+.08,y.fadeIn=.1,y.fadeOut=T+.08,y.size=this.reducedMotion?.82:1,y.color=se.ivory,x++;let R=Math.max(10,Math.min(36,Math.round(p/26))),A=this._scaledCount(R);for(let I=0;I<A;I++){let N=(I+.5)/A,L=1-N,B=L*L*l+2*L*N*v+N*N*h,V=L*L*c+2*L*N*M+N*N*u,k=this._fresh(),ne=Math.random()<.28;k.type=ne?Qr:jr,k.additive=!0,k.x=B+Te(-7,7),k.y=V+Te(-7,7),k.vx=Te(-11,11),k.vy=Te(-9,15),k.gravity=9,k.drag=1.5,k.rot=Math.random()*Rt,k.vr=Te(-.9,.9),k.twinkleFreq=Te(7,14),k.twinklePhase=Math.random()*Rt,k.size=ne?Te(1,2.1):Te(2.6,6.6),k.life=Te(.6,1.15),k.fadeIn=.06,k.fadeOut=.62,k.delay=N*E*.94+Te(0,.04),k.age=-k.delay,k.color=Xn(tM),x++}let P=this.reducedMotion?2:4;for(let I=0;I<P;I++){let N=this._fresh();N.type=jr,N.additive=!0,N.x=h+Te(-12,12),N.y=u+Te(-12,12),N.vx=Te(-14,14),N.vy=Te(-16,8),N.gravity=14,N.drag=1.8,N.rot=Math.random()*Rt,N.vr=Te(-.9,.9),N.twinkleFreq=Te(6,12),N.twinklePhase=Math.random()*Rt,N.size=Te(2.8,6.4),N.life=Te(.6,1.1),N.fadeIn=.06,N.fadeOut=.6,N.delay=E+Te(0,.06),N.age=-N.delay,N.color=Math.random()<.5?se.ivory:se.gold,x++}return x}firework({x:e,y:t,count:i,heart:s,shape:r}={}){let a=Uo(i,44,96);if(a<=0)return 0;let o=this._scaledCount(a),l=ai(e,this.width*.5),c=ai(t,this.height*.42),h=s===!0||r==="heart",u=this.reducedMotion,d=u?.82:1,f;h?f=1:(f=this._tone,this._tone=1-this._tone);let p=this._fresh();p.type=l0,p.additive=!0,p.variant=f,p.x=l,p.y=c,p.size=(h?104:124)*(u?.52:1),p.life=u?.4:.52,p.fadeIn=0,p.fadeOut=0,p.alpha=u?.62:1;let _=1;for(let m=0;m<o;m++){let g=this._fresh();g.additive=!0,g.x=l,g.y=c;let v;if(h?v=Math.random()<.62:v=(m&1)===0||Math.random()<.22,h){let M=(m+Te(0,1))/o*Rt,b=Math.sin(M),E=Math.cos(M),T=16*b*b*b,x=13*E-5*Math.cos(2*M)-2*Math.cos(3*M)-Math.cos(4*M),y=T/16,R=x/17,A=Math.hypot(y,R)||1,P=282*A*d*Te(.9,1.08);g.vx=y/A*P,g.vy=-R/A*P,g.gravity=26,g.drag=1.85,g.color=Xn(rM),g.size=v?Te(3.4,7.6):Te(1.3,2.4),g.life=Te(1.35,2.25),g.fadeIn=.06,g.fadeOut=.74}else{let M=(m+Te(0,1))/o*Rt,b=300*d*Math.pow(Te(.42,1),.72);g.vx=Math.cos(M)*b,g.vy=Math.sin(M)*b,g.gravity=58,g.drag=1.75,g.color=Xn(f===0?nM:sM),g.size=v?Te(3.8,8.8):Te(1.3,2.6),g.life=Te(1.35,2.25),g.fadeIn=.05,g.fadeOut=.72}v?(g.type=jr,g.rot=Math.random()*Rt,g.vr=Te(-.9,.9),g.twinkleFreq=Te(5,11),g.twinklePhase=Math.random()*Rt):(g.type=Qr,g.streak=Te(.032,.064),g.twinkleFreq=0),g.delay=Te(0,.06),g.age=-g.delay,_++}return _}stardust({x:e,y:t,count:i,radius:s}={}){let r=Uo(i,18,80);if(r<=0)return 0;let a=this._scaledCount(r),o=ai(e,this.width*.5),l=ai(t,this.height*.5),c=Math.min(this.width||1,this.height||1),h=Math.max(42,Math.min(112,c*.12)),u=Math.max(8,ai(s,h)),d=this.reducedMotion?.82:1,f=this.reducedMotion?.34:.46;for(let p=0;p<a;p++){let _=this._fresh(),m=p%3===2;_.type=m?Qr:jr,_.additive=!0;let g=Math.random()*Rt,v=Math.sqrt(Math.random())*u;_.x=o+Math.cos(g)*v,_.y=l+Math.sin(g)*v*.74,_.vx=Math.cos(g)*Te(2,13)*d+Te(-4,4),_.vy=Math.sin(g)*Te(2,9)*d-Te(4,16)*d,_.gravity=-4,_.drag=.9,_.rot=Math.random()*Rt,_.vr=Te(-.7,.7),_.twinkleFreq=Te(4.5,11),_.twinklePhase=Math.random()*Rt,_.size=m?Te(.9,2.1):Te(2.2,5.8),_.life=Te(1.45,2.55),_.fadeIn=.26,_.fadeOut=.82,_.delay=Math.random()*f,_.age=-_.delay,_.color=Xn(iM)}return a}_wipe(){let e=this.ctx;e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.globalCompositeOperation="source-over",e.clearRect(0,0,this.canvas.width,this.canvas.height),e.setTransform(this._sx,0,0,this._sy,0,0),e.lineCap="round",e.lineJoin="round"}_acquire(){let e=this.particles;if(e.length<Nd){let i=this._pool.length>0?this._pool.pop():pM();return e.push(i),i}let t=this._cursor%e.length;return this._cursor=(this._cursor+1)%e.length,e[t]}_fresh(){let e=mM(this._acquire());return this._dirty=!0,e}_scaledCount(e){return e<=0?0:this.reducedMotion?Math.max(1,Math.round(e*.35)):e}};var m0="pinkmas.sound.v1";function Ys(n,e,t){return n<e?e:n>t?t:n}function pi(n){if(!(!n||typeof n.disconnect!="function"))try{n.disconnect()}catch{}}function g0(n=2654435769){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ki(n){let e=Number(n);return Number.isFinite(e)?440*Math.pow(2,(e-69)/12):440}var K={C3:48,D3:50,F3:53,G3:55,Bb3:58,E4:64,F4:65,G4:67,A4:69,Bb4:70,C5:72,D5:74,E5:76,F5:77,G5:79,A5:81,Bb5:82,C6:84,D6:86,E6:88,F6:89,G6:91,A6:93,C7:96},_0=[{bass:K.F3,chord:[K.A4,K.C5],melody:[[0,K.A5],[1,K.C6],[2,K.A5]]},{bass:K.D3,chord:[K.F4,K.A4],melody:[[0,K.D6],[1,K.A5],[2,K.F5]]},{bass:K.Bb3,chord:[K.Bb4,K.D5],melody:[[0,K.Bb5],[1,K.D6],[1.5,K.C6],[2,K.Bb5]]},{bass:K.C3,chord:[K.G4,K.C5],melody:[[0,K.C6],[1,K.G5],[2,K.E5]]},{bass:K.F3,chord:[K.A4,K.C5],melody:[[0,K.A5],[1,K.C6],[2,K.F6]]},{bass:K.D3,chord:[K.F4,K.A4],melody:[[0,K.D6],[1,K.A5],[2,K.F5]]},{bass:K.Bb3,chord:[K.Bb4,K.D5],melody:[[0,K.Bb5],[1,K.D6],[2,K.C6]]},{bass:K.C3,chord:[K.E4,K.Bb4],melody:[[0,K.C6],[1,K.Bb5],[2,K.G5]]},{bass:K.Bb3,chord:[K.Bb4,K.D5],melody:[[0,K.Bb5],[1,K.D6],[2,K.Bb5]]},{bass:K.F3,chord:[K.A4,K.C5],melody:[[0,K.A5],[1,K.C6],[2,K.F6]]},{bass:K.G3,chord:[K.Bb4,K.D5],melody:[[0,K.G5],[1,K.Bb5],[1.5,K.A5],[2,K.G5]]},{bass:K.C3,chord:[K.G4,K.C5],melody:[[0,K.C6],[1,K.Bb5],[2,K.G5]]},{bass:K.Bb3,chord:[K.Bb4,K.D5],melody:[[0,K.Bb5],[1,K.D6],[1.5,K.C6],[2,K.D6]]},{bass:K.F3,chord:[K.A4,K.C5],melody:[[0,K.C6],[1,K.A5],[2,K.F5]]},{bass:K.C3,chord:[K.E4,K.Bb4],melody:[[0,K.C6],[1,K.Bb5],[2,K.G5]]},{bass:K.F3,chord:[K.A4,K.C5],melody:[[0,K.F5],[1,K.A5],[2,K.C6]]}],x0=80,v0=3,MM=_0.length*v0,vh=MM*(60/x0);function SM(){let n=[];return _0.forEach((e,t)=>{let i=t*v0;n.push({beat:i,midi:e.bass,velocity:.44,role:"bass",pan:0}),n.push({beat:i+1,midi:e.chord[0],velocity:.24,role:"chord",pan:-.12}),n.push({beat:i+1,midi:e.chord[1],velocity:.24,role:"chord",pan:.12}),n.push({beat:i+2,midi:e.chord[0],velocity:.2,role:"chord",pan:-.1}),n.push({beat:i+2,midi:e.chord[1],velocity:.2,role:"chord",pan:.1});for(let[s,r]of e.melody){let o=!Number.isInteger(s)?.42:s===0?.62:s===1?.54:.48;n.push({beat:i+s,midi:r,velocity:o,role:"melody",pan:0})}}),n.sort((e,t)=>e.beat-t.beat),n}var wM=SM(),TM=60/x0,u0=Object.freeze([72,74,77,79,81,84,86]),d0=Object.freeze([[1,.74],[2,.18],[3,.06],[4.2,.02]]),f0=Object.freeze([[.5,.1],[1,.66],[2,.18],[2.76,.09],[4.07,.05]]);function EM(n){return Ys(1.95-(n-48)*.024,.72,1.95)}function AM(n){return n>84?Math.max(.72,1-(n-84)*.035):1}function RM(n={}){let e=Math.max(1,Math.floor(Number(n.sampleRate)||48e3)),t=Math.max(.05,Number.isFinite(Number(n.duration))&&n.duration!==null&&n.duration!==""?Number(n.duration):2.4),i=Math.max(.05,Number(n.decay)||3.2),s=Ys(Number(n.damping)||.3,.01,1),r=Math.max(.001,Number(n.targetPeak)||.82),a=Number.isFinite(n.seed)?n.seed:5370206,o=Math.max(1,Math.round(e*t)),l=Number.isFinite(Number(n.predelay))&&n.predelay!==null&&n.predelay!==""?Math.max(0,Number(n.predelay)):.014,c=Ys(Math.floor(l*e),0,Math.max(0,o-1)),h=g0(a),u=new Float32Array(o),d=new Float32Array(o),f=.008,p=.14,_=0,m=0;for(let M=c;M<o;M++){let b=(M-c)/e,E=(o-M)/e,T=Math.min(1,b/f)*Math.exp(-i*b)*Math.min(1,E/p);_+=s*(h()*2-1-_),m+=s*(h()*2-1-m),u[M]=_*T,d[M]=m*T}let g=[[.011,.34,-.18],[.023,-.22,.26],[.037,.17,.14],[.061,-.1,-.16]];for(let[M,b,E]of g){let T=c+Math.round(M*e);T<o&&(u[T]+=b,d[T]+=E)}let v=0;for(let M=0;M<o;M++){let b=Math.abs(u[M]),E=Math.abs(d[M]);b>v&&(v=b),E>v&&(v=E)}if(v>1e-9){let M=r/v;for(let b=0;b<o;b++)u[b]*=M,d[b]*=M}return{sampleRate:e,duration:o/e,left:u,right:d}}function p0(n,e){try{if(typeof n.cancelAndHoldAtTime=="function"){n.cancelAndHoldAtTime(e);return}}catch{}let t=n.value;try{n.cancelScheduledValues(e)}catch{}try{n.setValueAtTime(t,e)}catch{}}function zd(n,e,t,i,s,r){let a=Math.max(.003,i),o=Math.max(0,s),l=Math.max(.02,r),c=e+a+o,h=c+l;return n.setValueAtTime(0,e),n.linearRampToValueAtTime(t,e+a),n.setValueAtTime(t,c),n.exponentialRampToValueAtTime(1e-4,h),n.linearRampToValueAtTime(0,h+.02),h+.02}function CM(){try{let n=globalThis.localStorage;return!!n&&n.getItem(m0)==="off"}catch{return!1}}function PM(n){try{let e=globalThis.localStorage;e&&e.setItem(m0,n?"off":"on")}catch{}}var yh=class{constructor(){this._ctx=null,this._master=null,this._musicBus=null,this._fxBus=null,this._reverb=null,this._reverbWet=null,this._noiseBuffer=null,this._noiseBufferRate=0,this._stateHandler=null,this._muted=CM(),this._unlocked=!1,this._disposed=!1,this._musicWanted=!1,this._musicActive=!1,this._musicTimer=null,this._musicVoices=new Set,this._eventIndex=0,this._loopBaseTime=0,this._nextNoteTime=0}get muted(){return this._muted}get unlocked(){return this._unlocked&&!this._disposed&&!!this._ctx&&this._ctx.state!=="closed"}get musicPlaying(){return this._musicActive&&!this._muted&&!this._disposed&&!!this._ctx&&this._ctx.state==="running"}async unlock(){if(this._disposed)return!1;let e=this._ensureContext();if(!e||e.state==="closed")return!1;if(e.state!=="running")try{await e.resume()}catch{}let t=e.state==="running";return this._unlocked=t,t?(this._applyMasterGain(!1),this._musicWanted&&!this._muted&&!this._musicActive&&this._beginMusic(),!0):!1}async suspend(){if(this._disposed)return;let e=this._ctx;if(!(!e||e.state==="closed")){this._cancelScheduler(),this._fadeOutMusicVoices(.1);try{e.state!=="closed"&&await e.suspend()}catch{}}}async resume(){if(this._disposed)return!1;let e=this._ctx;if(!e||e.state==="closed")return!1;if(e.state!=="running")try{await e.resume()}catch{}return e.state==="running"?(this._unlocked=!0,this._applyMasterGain(!1),this._musicWanted&&!this._muted&&!this._musicActive&&this._beginMusic(),!0):!1}async dispose(){if(this._disposed)return;this._disposed=!0,this._musicWanted=!1,this._unlocked=!1,this._cancelScheduler();let e=this._ctx,t=Array.from(this._musicVoices);this._musicVoices.clear();for(let i of t)try{i.cleanup()}catch{}if(e&&this._stateHandler&&typeof e.removeEventListener=="function")try{e.removeEventListener("statechange",this._stateHandler)}catch{}if(this._stateHandler=null,this._noiseBuffer=null,this._noiseBufferRate=0,this._master=null,this._musicBus=null,this._fxBus=null,this._reverb=null,this._reverbWet=null,this._ctx=null,e&&e.state!=="closed"&&typeof e.close=="function")try{await e.close()}catch{}}setMuted(e){let t=!!e;if(PM(t),this._muted===t||(this._muted=t,this._disposed))return;if(t){this._stopMusicInternal(),this._applyMasterGain(!0);return}this._applyMasterGain(!1);let i=this._ctx;if(!i||i.state==="closed"){this._musicWanted&&this.unlock();return}if(i.state!=="running"){this.unlock();return}this._unlocked=!0,this._musicWanted&&!this._musicActive&&this._beginMusic()}async startMusic(){return this._disposed||(this._musicWanted=!0,this._muted)?!1:!await this.unlock()||this._disposed||this._muted||!this._musicWanted?!!this.musicPlaying:(this._musicActive||this._beginMusic(),this.musicPlaying)}stopMusic(){this._musicWanted=!1,!this._disposed&&this._stopMusicInternal()}chime(e=0){let t=Number(e),i=Number.isFinite(t)?Ys(Math.round(t),0,u0.length-1):0,s=u0[i];this._runFx((r,a)=>{this._playPluck(r,this._fxBus,ki(s),a,{gain:.62,decay:1.75})})}sparkle(){this._runFx((e,t)=>{let i=[K.C6,K.D6,K.F6,K.G6,K.A6,K.C7],s=[-.42,.34,-.18,.46,-.28,.22],r=[.3,.27,.24,.21,.18,.15];i.forEach((a,o)=>{this._playPluck(e,this._fxBus,ki(a),t+o*.055,{gain:r[o],decay:.9-o*.05,pan:s[o]})}),this._playNoise(e,this._fxBus,t+.02,{gain:.45,attack:.14,hold:.08,release:.6,filter:"bandpass",freq:2600,endFreq:3600,q:1.1,pan:.1})})}wish(){this._runFx((e,t)=>{this._playTone(e,this._fxBus,t,{freq:ki(K.F4),gain:.18,attack:.35,hold:.85,release:.85}),this._playTone(e,this._fxBus,t+.05,{freq:ki(K.C5),endFreq:ki(K.C6),gain:.09,attack:.4,hold:.45,release:.85,glide:1.1});let i=[K.F5,K.A5,K.C6,K.F6],s=[-.2,.15,-.1,.25];i.forEach((r,a)=>{this._playPluck(e,this._fxBus,ki(r),t+.02+a*.13,{gain:.42-a*.035,decay:1.8-a*.08,pan:s[a]})}),this._playNoise(e,this._fxBus,t+.1,{gain:.34,attack:.5,hold:.25,release:.8,filter:"bandpass",freq:1600,endFreq:3e3,q:1,pan:.05})})}heart(){this._runFx((e,t)=>{let i=(s,r,a)=>{this._playTone(e,this._fxBus,s,{freq:r,endFreq:r*.5,gain:a,attack:.012,hold:.03,release:.2,glide:.16})};i(t,128,.55),i(t+.23,112,.4),this._playPluck(e,this._fxBus,ki(K.F5),t+.04,{gain:.25,decay:1.5,pan:-.12}),this._playPluck(e,this._fxBus,ki(K.A5),t+.15,{gain:.21,decay:1.5,pan:.12})})}storm(){this._runFx((e,t)=>{this._playNoise(e,this._fxBus,t,{gain:1.9,attack:1.2,hold:.7,release:1.7,filter:"bandpass",freq:300,endFreq:660,settleFreq:340,q:.7,pan:-.35,offset:0}),this._playNoise(e,this._fxBus,t+.15,{gain:1,attack:1.35,hold:.55,release:1.6,filter:"bandpass",freq:780,endFreq:1250,settleFreq:820,q:.9,pan:.35,offset:1.4}),this._playTone(e,this._fxBus,t+.2,{freq:72,endFreq:58,gain:.11,attack:1.4,hold:.5,release:1.5,glide:2.4})})}bell(){this._runFx((e,t)=>{this._playPluck(e,this._fxBus,ki(K.A5),t,{gain:.8,decay:1.8,partials:f0,pan:-.1}),this._playPluck(e,this._fxBus,ki(K.E6),t+.15,{gain:.46,decay:1.4,partials:f0,pan:.15})})}letter(){this._runFx((e,t)=>{this._playNoise(e,this._fxBus,t,{gain:.95,attack:.05,hold:.08,release:.28,filter:"bandpass",freq:2300,endFreq:1500,q:.7,pan:-.2,offset:0}),this._playNoise(e,this._fxBus,t+.17,{gain:.65,attack:.06,hold:.06,release:.32,filter:"bandpass",freq:1700,endFreq:1200,q:.7,pan:.2,offset:.9});let i=[K.F5,K.A5,K.C6,K.F6],s=[-.15,.12,-.08,.18];i.forEach((r,a)=>{this._playPluck(e,this._fxBus,ki(r),t+.05+a*.11,{gain:.3-a*.025,decay:1.5,pan:s[a]})}),this._playTone(e,this._fxBus,t+.04,{freq:ki(K.F4),gain:.15,attack:.22,hold:.6,release:.8})})}uiClick(){this._runFx((e,t)=>{this._playTone(e,this._fxBus,t,{freq:760,endFreq:540,type:"triangle",gain:.2,attack:.004,hold:.012,release:.07,glide:.08}),this._playNoise(e,this._fxBus,t,{gain:.4,attack:.004,hold:.004,release:.035,filter:"bandpass",freq:2400,q:1.2})})}_ensureContext(){if(this._disposed)return null;if(this._ctx)return this._ctx;let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(typeof e!="function")return null;let t;try{t=new e}catch{return null}try{this._buildGraph(t)}catch{try{typeof t.close=="function"&&t.close()}catch{}return null}this._ctx=t;let i=()=>{if(this._ctx!==t||this._disposed)return;let s=t.state;s==="running"?(this._unlocked=!0,this._musicWanted&&!this._muted&&!this._musicActive&&(this._applyMasterGain(!1),this._beginMusic())):s==="suspended"?this._musicActive&&(this._cancelScheduler(),this._fadeOutMusicVoices(.08)):s==="closed"&&(this._unlocked=!1,this._cancelScheduler())};if(this._stateHandler=i,typeof t.addEventListener=="function")t.addEventListener("statechange",i);else try{t.onstatechange=i}catch{}return t}_buildGraph(e){let t=e.createGain();t.gain.value=this._muted?0:.18,t.connect(e.destination);let i=e.createGain();i.gain.value=1.25,i.connect(t);let s=e.createGain();s.gain.value=.85,s.connect(t);let r=null,a=null,o=Number(e.sampleRate)>0?e.sampleRate:48e3;if(typeof e.createConvolver=="function"&&typeof e.createBuffer=="function")try{let l=RM({sampleRate:o}),c=e.createBuffer(2,l.left.length,o);c.getChannelData(0).set(l.left),c.getChannelData(1).set(l.right),r=e.createConvolver(),r.buffer=c;try{r.normalize=!0}catch{}a=e.createGain(),a.gain.value=.42,r.connect(a),a.connect(t);let h=e.createGain();h.gain.value=.62,i.connect(h),h.connect(r);let u=e.createGain();u.gain.value=.38,s.connect(u),u.connect(r)}catch{pi(a),pi(r),r=null,a=null}this._master=t,this._musicBus=i,this._fxBus=s,this._reverb=r,this._reverbWet=a}_applyMasterGain(e=!1){let t=this._ctx,i=this._master;if(!t||!i||t.state==="closed")return;let s=this._muted?0:.18,r=t.currentTime;try{p0(i.gain,r),i.gain.linearRampToValueAtTime(s,r+(e?.025:.04))}catch{try{i.gain.value=s}catch{}}}_beginMusic(){if(this._disposed||this._musicActive||this._muted||!this._musicWanted)return!1;let e=this._ctx;return!e||e.state!=="running"||!this._musicBus?!1:(this._musicTimer!==null&&(clearInterval(this._musicTimer),this._musicTimer=null),this._musicActive=!0,this._eventIndex=0,this._loopBaseTime=e.currentTime+.12,this._nextNoteTime=this._loopBaseTime,this._scheduleTick(),this._musicTimer=setInterval(()=>this._scheduleTick(),100),!0)}_cancelScheduler(){this._musicActive=!1,this._musicTimer!==null&&(clearInterval(this._musicTimer),this._musicTimer=null)}_stopMusicInternal(){this._cancelScheduler(),this._fadeOutMusicVoices(.32)}_fadeOutMusicVoices(e=.32){if(this._musicVoices.size===0)return;let t=Array.from(this._musicVoices);this._musicVoices.clear();let i=this._ctx;if(!i||i.state==="closed"){for(let r of t)try{r.cleanup()}catch{}return}let s=i.currentTime;for(let r of t)try{r.fadeOut(s,e)}catch{try{r.cleanup()}catch{}}}_scheduleTick(){if(!this._musicActive||this._disposed)return;let e=this._ctx;if(!e||e.state!=="running")return;let t=wM,i=TM,s=e.currentTime;if(this._nextNoteTime<s-.05){let o=Math.max(0,Math.floor((s-.05-this._loopBaseTime)/vh));this._loopBaseTime+=o*vh;let l=0;for(;l<t.length&&this._loopBaseTime+t[l].beat*i<s-.05;)l++;l>=t.length&&(l=0,this._loopBaseTime+=vh),this._eventIndex=l,this._nextNoteTime=this._loopBaseTime+t[l].beat*i}let r=s+.35,a=0;for(;this._nextNoteTime<r&&a<64;){a++;let o=t[this._eventIndex];this._scheduleMusicNote(o,this._nextNoteTime),this._eventIndex++,this._eventIndex>=t.length&&(this._eventIndex=0,this._loopBaseTime+=vh),this._nextNoteTime=this._loopBaseTime+t[this._eventIndex].beat*i}}_scheduleMusicNote(e,t){let i=this._ctx;!i||!this._musicBus||t<i.currentTime-.02||this._playPluck(i,this._musicBus,ki(e.midi),t,{gain:e.velocity*AM(e.midi),decay:EM(e.midi),partials:d0,pan:e.pan||0,track:this._musicVoices})}_runFx(e){if(this._disposed||this._muted)return;let t=this._ctx;if(!t||t.state==="closed"||!this._fxBus)return;let i=()=>{try{e(t,t.currentTime+.012)}catch{}};if(t.state==="running"){this._unlocked=!0,i();return}try{Promise.resolve(t.resume()).then(()=>{this._disposed||this._muted||this._ctx!==t||t.state!=="running"||(this._unlocked=!0,i())}).catch(()=>{})}catch{}}_getNoiseBuffer(e){let t=Math.max(8e3,Math.floor(Number(e.sampleRate)||48e3));if(this._noiseBuffer&&this._noiseBufferRate===t)return this._noiseBuffer;if(typeof e.createBuffer!="function")return null;try{let i=Math.floor(t*4),s=e.createBuffer(1,i,t),r=s.getChannelData(0),a=g0(12648430);for(let o=0;o<i;o++)r[o]=a()*2-1;return this._noiseBuffer=s,this._noiseBufferRate=t,s}catch{return null}}_playPluck(e,t,i,s,r={}){if(!t)return null;let{gain:a=.4,decay:o=1.2,attack:l=.006,partials:c=d0,pan:h=0,track:u=null}=r,d=e.currentTime,f=s<d?d+.002:s,p=Math.max(2e-4,a),_=e.createGain(),m=null;if(h&&typeof e.createStereoPanner=="function")try{m=e.createStereoPanner(),m.pan.value=Ys(h,-1,1),_.connect(m),m.connect(t)}catch{m=null,_.connect(t)}else _.connect(t);let g=zd(_.gain,f,p,l,0,o),v=[],M=null;for(let[x,y]of c){let R=e.createOscillator();R.type="sine",R.frequency.setValueAtTime(Math.max(20,i*x),f);let A=e.createGain();A.gain.value=y,R.connect(A),A.connect(_),R.start(f),R.stop(g+.02),v.push(R,A),M=R}let b=!1,E=()=>{if(!b){b=!0,pi(_),pi(m);for(let x of v)pi(x);u&&u.delete(T)}},T={env:_,panner:m,nodes:v,cleanup:E,fadeOut:(x,y=.25)=>{let R=Math.max(x,e.currentTime);try{p0(_.gain,R),_.gain.linearRampToValueAtTime(0,R+y)}catch{}let A=R+y+.04;for(let P of v)if(typeof P.stop=="function")try{P.stop(A)}catch{}}};return M&&(M.onended=E),u&&u.add(T),T}_playTone(e,t,i,s={}){if(!t)return null;let{freq:r=440,endFreq:a=null,type:o="sine",gain:l=.2,attack:c=.02,hold:h=.1,release:u=.3,pan:d=0,partials:f=null,glide:p=null}=s,_=e.currentTime,m=i<_?_+.002:i,g=Math.max(2e-4,l),v=e.createGain(),M=null;if(d&&typeof e.createStereoPanner=="function")try{M=e.createStereoPanner(),M.pan.value=Ys(d,-1,1),v.connect(M),M.connect(t)}catch{M=null,v.connect(t)}else v.connect(t);let b=zd(v.gain,m,g,c,h,u),E=f&&f.length?f:[[1,1]],T=[],x=null;for(let[A,P]of E){let I=e.createOscillator();if(I.type=f?"sine":o,I.frequency.setValueAtTime(Math.max(20,r*A),m),a){let L=Math.max(.02,p??b-m);I.frequency.exponentialRampToValueAtTime(Math.max(20,a*A),Math.min(b+.02,m+L))}let N=e.createGain();N.gain.value=P,I.connect(N),N.connect(v),I.start(m),I.stop(b+.02),T.push(I,N),x=I}let y=!1,R=()=>{if(!y){y=!0,pi(v),pi(M);for(let A of T)pi(A)}};return x&&(x.onended=R),{env:v,panner:M,nodes:T,cleanup:R}}_playNoise(e,t,i,s={}){if(!t)return null;let{gain:r=.2,attack:a=.02,hold:o=.1,release:l=.4,filter:c="bandpass",freq:h=1200,endFreq:u=null,settleFreq:d=null,q:f=.8,pan:p=0,offset:_=0,sweep:m=null}=s,g=this._getNoiseBuffer(e);if(!g||typeof e.createBufferSource!="function"||typeof e.createBiquadFilter!="function")return null;let v=e.currentTime,M=i<v?v+.002:i,b=Math.max(2e-4,r),E=e.createGain(),T=null;if(p&&typeof e.createStereoPanner=="function")try{T=e.createStereoPanner(),T.pan.value=Ys(p,-1,1),E.connect(T),T.connect(t)}catch{T=null,E.connect(t)}else E.connect(t);let x=zd(E.gain,M,b,a,o,l),y=null,R=null;try{y=e.createBufferSource(),y.buffer=g,y.loop=!0;let L=y;if(R=e.createBiquadFilter(),R.type=c,R.Q.value=f,R.frequency.setValueAtTime(Math.max(20,h),M),u){let B=M+Math.min(x-M,Math.max(.05,m??Math.max(.003,a)+Math.max(0,o)));R.frequency.exponentialRampToValueAtTime(Math.max(20,u),B),d&&R.frequency.exponentialRampToValueAtTime(Math.max(20,d),x)}L.connect(R),L=R,L.connect(E)}catch{return pi(R),pi(y),pi(E),pi(T),null}let A=!1,P=()=>{A||(A=!0,pi(E),pi(T),pi(R),pi(y))};y.onended=P;let I=Number(g.duration)>0?g.duration:4,N=((Number(_)||0)%I+I)%I;return y.start(M,N),y.stop(x+.03),{env:E,panner:T,nodes:[R,y],cleanup:P}}};var Mt=(n,e=document)=>e.querySelector(n),IM=(n,e=document)=>Array.from(e.querySelectorAll(n));function Bi(n,e,t){let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i}async function LM(n){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(n),!0}catch{}try{let e=document.createElement("textarea");e.value=n,e.setAttribute("readonly",""),e.style.position="fixed",e.style.opacity="0",e.style.pointerEvents="none",document.body.appendChild(e),e.select();let t=document.execCommand("copy");return e.remove(),t}catch{return!1}}var bh=class{constructor({data:e,onReset:t=()=>{},onHotspotActivate:i=()=>{},onWishStarActivate:s=()=>{}}){this.data=e,this.onReset=t,this.onHotspotActivate=i,this.onWishStarActivate=s,this.app=Mt("#app"),this.cover=Mt("#cover"),this.stageNote=Mt("#stage-note"),this.whisper=Mt("#whisper"),this.whisperText=Mt("#whisper-text"),this.toastInner=Mt("#toast-region"),this.wishStarLayer=Mt("#wish-star-layer"),this.hotspotLayer=Mt("#hotspots"),this.hintsDialog=Mt("#hints-dialog"),this.wishDialog=Mt("#wish-dialog"),this.letterDialog=Mt("#letter-dialog"),this.cameraDialog=Mt("#camera-dialog"),this.hintList=Mt("#hint-list"),this.hintsTotal=Mt("#hints-total-found"),this.hintsCount=Mt("#hints-count"),this.wishInput=Mt("#wish-input"),this.wishForm=Mt("#wish-form"),this.wishError=Mt("#wish-error"),this.wishCount=Mt("#wish-count"),this.wishCopyBtn=Mt("#wish-copy-btn"),this.dialogs=IM("dialog"),this.hotspotButtons=new Map,this._dialogCount=0,this._dialogTriggers=new Map,this._pendingWishTrigger=null,this._wishResolve=null,this._letterResolve=null,this._wishStar=null,this._progress=null,this._progressCount=0,this._wishCopyResetTimer=0,this._whisperQueue=[],this._whisperActive=!1,this._whisperTimer=0,this._whisperEpoch=0,this._enterResolve=null,this._entered=!1,this._resetArmed=!1,this._resetTimer=0,this._reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this._applyPersonalisation(),this._bindDialogs(),this._bindWishForm(),this._bindReset(),this._setInitialCoverState()}_applyPersonalisation(){let{to:e,from:t,isPersonalized:i}=this.data,s=(r,a)=>{let o=document.getElementById(r);o&&(o.textContent=a)};s("cover-to",e),s("brand-to",e),s("letter-to",e),s("letter-from",t),Mt("#letter-from").parentElement.hidden=!t,this.wishStarLayer?.setAttribute("aria-label","\u6211\u7684\u613F\u671B"),i&&(document.title=`Merry Christmas \xB7 \u7ED9${e}`)}_setInitialCoverState(){this.app.inert=!0,this.cover.hidden=!1,requestAnimationFrame(()=>{Mt("#enter-btn")?.focus({preventScroll:!0})})}enterApp(){return this._entered?Promise.resolve():(this._entered=!0,new Promise(e=>{this._enterResolve=e,this.app.classList.add("is-entering"),this.cover.classList.add("is-leaving");let t=this._reduceMotion?60:950;window.setTimeout(()=>{this.cover.hidden=!0,this.cover.classList.remove("is-leaving"),this.app.classList.remove("is-entering"),this.app.classList.add("is-entered"),this.app.inert=!1,this._enterResolve&&(this._enterResolve(),this._enterResolve=null);let i=document.querySelector(".skip-link");i&&i.setAttribute("href","#dock"),Mt("#gesture-btn")?.focus({preventScroll:!0}),window.setTimeout(()=>{this._reduceMotion||this.stageNote?.classList.add("is-hidden")},9e3)},t)}))}hideStageNote(){this.stageNote?.classList.add("is-hidden")}setReducedMotion(e){this._reduceMotion=!!e}_emitModalChange(){window.dispatchEvent(new CustomEvent("gift:modalchange",{detail:{open:this._dialogCount>0,count:this._dialogCount}}))}_onDialogOpened(){this._dialogCount+=1,this._emitModalChange()}_onDialogClosed(e){if(this._dialogCount>0&&(this._dialogCount-=1),this._emitModalChange(),e===this.wishDialog&&this._resolveWish(null),e===this.letterDialog&&this._resolveLetter(),e===this.hintsDialog){this._resetArmed=!1,window.clearTimeout(this._resetTimer);let i=Mt("#reset-progress-btn");i&&(i.textContent="\u91CD\u65B0\u5F00\u59CB")}let t=this._dialogTriggers.get(e);this._dialogTriggers.delete(e),this._dialogCount===0&&(t&&t.isConnected&&typeof t.focus=="function"&&t.focus({preventScroll:!0}),this._pumpWhisper())}showDialog(e,t=null){if(!e||e.open)return;let i=document.activeElement,s=t&&typeof t.focus=="function"?t:i&&i!==document.body&&typeof i.focus=="function"?i:null;s?this._dialogTriggers.set(e,s):this._dialogTriggers.delete(e),e.showModal(),this._onDialogOpened()}closeDialog(e){!e||!e.open||e.close()}openCameraDialog(e=null){if(this.cameraDialog.open)return;let t=/MicroMessenger/i.test(navigator.userAgent),i=Mt("#camera-inapp");i&&(i.hidden=!t),this.showDialog(this.cameraDialog,e)}openHints(e=null){this.hintsDialog.open||this.showDialog(this.hintsDialog,e)}_bindDialogs(){for(let e of this.dialogs)e.addEventListener("close",()=>this._onDialogClosed(e)),e.addEventListener("click",t=>{t.target===e&&e.close()});document.addEventListener("click",e=>{let t=e.target.closest?.("[data-close-dialog]");if(!t)return;let i=t.closest("dialog");i&&i.close()})}_openWishDialog(e="",t=null){this.wishInput.value=e,this.wishError.textContent="",this.wishCopyBtn.hidden=!e,this.wishCopyBtn.textContent="\u590D\u5236\u613F\u671B",this._syncWishCount(),this.showDialog(this.wishDialog,t),requestAnimationFrame(()=>{this.wishInput.focus({preventScroll:!0}),this.wishInput.setSelectionRange(this.wishInput.value.length,this.wishInput.value.length)})}requestWish(e=""){if(this.wishDialog.open)return Promise.resolve(null);this._wishResolve&&this._wishResolve(null);let t=document.activeElement,i=this._pendingWishTrigger||(t&&t!==document.body&&typeof t.focus=="function"?t:null);return this._pendingWishTrigger=null,new Promise(s=>{this._wishResolve=s,this._openWishDialog(e,i)})}_resolveWish(e){if(!this._wishResolve)return;let t=this._wishResolve;this._wishResolve=null,t(e)}_bindWishForm(){let e=this.wishInput;e.addEventListener("input",()=>{this._syncWishCount(),this.wishError.textContent="",this.wishCopyBtn.hidden=!e.value.trim()}),this.wishForm.addEventListener("submit",t=>{t.preventDefault();let i=ir(e.value,tr.msg);if(!i){this.wishError.textContent="\u5199\u4E00\u53E5\u5C0F\u5C0F\u7684\u613F\u671B\u5427\u3002",e.focus();return}this._resolveWish(i),this.closeDialog(this.wishDialog)}),this.wishCopyBtn.addEventListener("click",async()=>{let t=ir(e.value,tr.msg);if(!t)return;await LM(t)?(this.wishCopyBtn.textContent="\u5DF2\u590D\u5236",window.clearTimeout(this._wishCopyResetTimer),this._wishCopyResetTimer=window.setTimeout(()=>{this.wishCopyBtn.textContent="\u590D\u5236\u613F\u671B"},1600),this.toast(rl.copied)):this.toast("\u6CA1\u80FD\u81EA\u52A8\u590D\u5236\uFF0C\u957F\u6309\u6587\u5B57\u624B\u52A8\u590D\u5236\u5427\u3002")})}_syncWishCount(){this.wishCount.textContent=String(Array.from(this.wishInput.value).length)}setWishStar(e){if(!e){this.clearWishStar();return}if(!this._wishStar){let t=Bi("button","wish-star");t.type="button",t.innerHTML=`
        <svg class="wish-star__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.4c.5 5.3 3.7 8.5 9.1 9.1-5.4.6-8.6 3.8-9.1 9.1-.5-5.3-3.7-8.5-9.1-9.1 5.4-.6 8.6-3.8 9.1-9.1Z" />
        </svg>
        <span class="wish-star__label">\u6211\u7684\u613F\u671B</span>`,t.addEventListener("click",()=>{this._pendingWishTrigger=t,this.onWishStarActivate()});let i=window.matchMedia("(max-width: 700px)").matches;t.style.left=i?"78%":"83%",t.style.top=i?"31%":"30%",this.wishStarLayer.appendChild(t),this._wishStar=t}this._wishStar.setAttribute("aria-label",`\u67E5\u770B\u6211\u7684\u613F\u671B\uFF1A${e}`),this._wishStar.title=e,this._wishStar.hidden=!1}clearWishStar(){this._wishStar&&(this._wishStar.remove(),this._wishStar=null)}openLetter(e){let t=Mt("#letter-to"),i=Mt("#letter-from"),s=Mt("#letter-body");t&&(t.textContent=e.to),i&&(i.textContent=e.from),s.replaceChildren();for(let r of e.paragraphs){let a=Bi("p");r.split(`
`).forEach((l,c)=>{c&&a.appendChild(document.createElement("br")),a.appendChild(document.createTextNode(l))}),s.appendChild(a)}return this.letterDialog.open?Promise.resolve():new Promise(r=>{this._letterResolve=r,this.showDialog(this.letterDialog)})}_resolveLetter(){if(!this._letterResolve)return;let e=this._letterResolve;this._letterResolve=null,e()}updateProgress(e,t){this._progress=e,this._progressCount=t,this.hintsCount&&(this.hintsCount.textContent=`${t} / ${on.length}`),this.hintsTotal&&(this.hintsTotal.textContent=String(t)),this._renderHints(),this._refreshHotspotLabels()}_renderHints(){if(!this.hintList)return;let e=this._progress||{found:{},balls:[],gifts:[]};this.hintList.replaceChildren(),on.forEach((t,i)=>{let s=!!e.found[t.id],r=Bi("li",`hint${s?" is-found":""}`);r.dataset.egg=t.id;let a=Bi("span","hint__no",String(i+1).padStart(2,"0")),o=Bi("div","hint__main"),l=Bi("span","hint__name",s?t.title:"\uFF1F\uFF1F\uFF1F"),c=Bi("span","hint__riddle",t.hint);o.append(l,c);let h="";t.id==="balls"&&(h=`${e.balls.filter(Boolean).length} / 7`),t.id==="gifts"&&(h=`${e.gifts.filter(Boolean).length} / 3`),h&&!s&&o.appendChild(Bi("span","hint__extra",h));let u=Bi("span","hint__state");if(u.setAttribute("aria-hidden","true"),u.textContent=s?"\u2713":"",r.append(a,o,u),s){let d=Bi("span","sr-only","\u5DF2\u53D1\u73B0");r.appendChild(d)}else{let d=Bi("span","sr-only","\u5C1A\u672A\u53D1\u73B0\u7684\u5C0F\u79D8\u5BC6");r.appendChild(d)}this.hintList.appendChild(r)})}_bindReset(){let e=Mt("#reset-progress-btn");e&&e.addEventListener("click",()=>{if(!this._resetArmed){this._resetArmed=!0,e.textContent="\u518D\u70B9\u4E00\u6B21\u786E\u8BA4",window.clearTimeout(this._resetTimer),this._resetTimer=window.setTimeout(()=>{this._resetArmed=!1,e.textContent="\u91CD\u65B0\u5F00\u59CB"},3e3);return}this._resetArmed=!1,window.clearTimeout(this._resetTimer),e.textContent="\u91CD\u65B0\u5F00\u59CB",this.onReset()})}showWhisper(e,{duration:t=4600}={}){e&&(this._whisperQueue.push({text:e,duration:t}),this._pumpWhisper())}_pumpWhisper(){if(this._whisperActive||this._dialogCount>0)return;let e=this._whisperQueue.shift();if(!e)return;this._whisperActive=!0;let t=this._whisperEpoch;this.whisperText.textContent=e.text,this.whisper.hidden=!1,this.whisper.offsetWidth,this.whisper.classList.add("is-visible"),window.clearTimeout(this._whisperTimer),this._whisperTimer=window.setTimeout(()=>{t===this._whisperEpoch&&(this.whisper.classList.remove("is-visible"),window.setTimeout(()=>{t===this._whisperEpoch&&(this.whisper.classList.contains("is-visible")||(this.whisper.hidden=!0),this._whisperQueue.length&&this._dialogCount===0?(this._whisperActive=!1,this._pumpWhisper()):this._whisperActive=!1)},this._reduceMotion?20:420))},e.duration)}clearWhispers(){this._whisperQueue=[],this._whisperEpoch+=1,this._whisperActive=!1,window.clearTimeout(this._whisperTimer),this.whisper.classList.remove("is-visible"),this.whisper.hidden=!0}toast(e,{duration:t=2600}={}){if(!e)return;let i=Bi("div","toast",e);for(this.toastInner.appendChild(i);this.toastInner.children.length>3;)this.toastInner.firstElementChild?.remove();window.setTimeout(()=>i.remove(),t)}initHotspots(e){if(this.hotspotLayer){this.hotspotLayer.replaceChildren(),this.hotspotButtons.clear();for(let t of e){let i=Bi("button","hotspot");i.type="button",i.dataset.id=t.id,i.textContent="",i.hidden=!t.visible,i.setAttribute("aria-label",this._labelFor(t.id,t.label)),i.dataset.label=this._labelFor(t.id,t.label),i.addEventListener("click",()=>{this.onHotspotActivate(t.id)}),this.hotspotButtons.set(t.id,i),this.hotspotLayer.appendChild(i)}this._refreshHotspotLabels()}}syncHotspots(e){for(let t of e){let i=this.hotspotButtons.get(t.id);i&&(t.visible||(i.hidden=!0),i.setAttribute("aria-label",this._labelFor(t.id,t.label)),i.dataset.label=this._labelFor(t.id,t.label))}}_labelFor(e,t){let i=this._progress;if(e.startsWith("ball-")){let s=Number(e.slice(5)),r=!!i?.balls?.[s];return`\u8BB8\u613F\u7403 ${s+1}${r?"\uFF0C\u5DF2\u70B9\u4EAE":""}`}if(e.startsWith("gift-")){let s=Number(e.slice(5)),r=!!i?.gifts?.[s];return`\u793C\u7269\u76D2 ${s+1}${r?"\uFF0C\u5DF2\u6253\u5F00":""}`}return t||e}_refreshHotspotLabels(){for(let[e,t]of this.hotspotButtons){let i=this._labelFor(e,t.dataset.label?.replace(/，已.*$/,""));t.setAttribute("aria-label",i),t.dataset.label=i}}updateHotspotPositions(e){for(let[t,i]of this.hotspotButtons){let s=e.getScreenPoint(t);if(!!!(s&&s.visible&&s.z>-1&&s.z<1)){i.hidden||(i.hidden=!0);continue}i.hidden&&(i.hidden=!1);let a=Math.round(s.x),o=Math.round(s.y);i.style.left=`${a}px`,i.style.top=`${o}px`}}};var Sh=7,Bo=3,Mh=Object.freeze(["rose","champagne","aurora"]),DM=Object.freeze({rose:"\u73AB\u7470",champagne:"\u9999\u69DF",aurora:"\u6781\u5149"}),y0=new Set(on.map(n=>n.id)),Mn=Object.freeze({hearts:1400,snow:2e3,lights:1300,circle:1600,aurora:1500,bell:2200,envelope:1200,envelopeHint:1500,ballReplay:1400,giftReplay:1800}),Dt=Object.freeze({gap:560,wish:3600,ball:3200,ballReplay:2800,gift:3400,giftFinal:4400,giftReplay:2800,giftFinalReplay:3600,heart:4200,snow:4200,lights:3600,circle:4800,aurora:4600,bell:3800,envelope:4800,finale:9e3}),NM=18e3,Hd=2600,FM=2e3,UM=8;function Sn(){let n=Number(globalThis.innerWidth)||1280,e=Number(globalThis.innerHeight)||800;return{width:n,height:e}}function Gd(n){let e=n&&typeof n=="object"?n:{},t=e.found&&typeof e.found=="object"?e.found:{},i={};for(let s of y0)t[s]===!0&&(i[s]=!0);return{found:i,balls:Array.from({length:Sh},(s,r)=>Array.isArray(e.balls)&&e.balls[r]===!0),gifts:Array.from({length:Bo},(s,r)=>Array.isArray(e.gifts)&&e.gifts[r]===!0)}}var wh=class{constructor({scene:e,view:t,ui:i,fx:s,audio:r,store:a,data:o,reducedMotion:l=!1,onError:c=null}={}){this.scene=e||null,this.view=t||null,this.ui=i||null,this.fx=s||null,this.audio=r||null,this.store=a||null,this.data=o&&typeof o=="object"?o:{},this.reducedMotion=!!l,this.onError=typeof c=="function"?c:null,this.paletteIndex=0,this.progress=Gd(null),this.lastError=null,this._cooldowns=new Map,this._timers=new Set,this._whisperQueue=[],this._whisperActive=null,this._whisperTimer=null,this._envelopeUnlocked=!1,this._envelopeRevealed=!1,this._revealTimer=null,this._auroraActive=!1,this._auroraTimer=null,this._finaleScheduled=!1,this._finaleShown=!1,this._wishPending=!1,this._letterPending=!1,this._generation=0,this.restore()}get foundCount(){return this._safeCount()}get envelopeUnlocked(){return this._envelopeUnlocked}restore(){this.progress=Gd(this._safe(()=>this.store?.loadProgress?.()));for(let s=0;s<Sh;s+=1)this.progress.balls[s]&&this._safe(()=>this.scene?.setBallFound?.(s,!0));for(let s=0;s<Bo;s+=1)this.progress.gifts[s]&&this._safe(()=>this.scene?.setGiftOpen?.(s,!0));let e=this._allBallsFound();this._envelopeUnlocked=e,this._envelopeRevealed=e,this._safe(()=>this.scene?.setEnvelopeVisible?.(e));let t=this._safe(()=>this.store?.loadWish?.());t&&this._safe(()=>this.ui?.setWishStar?.(t)),this._applyPalette(0);let i=this._safeCount();return this._syncProgress(i),i>=on.length&&(this._finaleShown=!0),this.progress}async trigger(e){return this._dispatch(e)}async triggerAction(e){return this._dispatch(e)}markFound(e,t={}){return typeof e!="string"||!y0.has(e)||this.progress.found[e]===!0?!1:(this.progress.found[e]=!0,this._commit()>=on.length&&this._celebrateFinale({delay:Number.isFinite(t?.finaleDelay)?t.finaleDelay:Hd,duration:Number.isFinite(t?.finaleDuration)?t.finaleDuration:Dt.finale}),!0)}reset(){return this._generation+=1,this._clearWhispers(),this._clearAurora(),this._clearAllTimers(),this._safe(()=>this.store?.resetRecipient?.()),this.progress=Gd(this._safe(()=>this.store?.loadProgress?.())),this._safe(()=>this.scene?.resetVisuals?.()),this._safe(()=>this.scene?.setEnvelopeVisible?.(!1)),this._safe(()=>this.view?.resetCircleExploration?.()),this._envelopeUnlocked=!1,this._envelopeRevealed=!1,this._revealTimer=null,this._finaleScheduled=!1,this._finaleShown=!1,this._cooldowns.clear(),this._applyPalette(0),this._safe(()=>this.ui?.clearWishStar?.()),this._safe(()=>this.ui?.clearWhispers?.()),this._safe(()=>this.ui?.updateProgress?.(this.progress,0)),this._safe(()=>this.audio?.uiClick?.()),this._safe(()=>this.ui?.toast?.("\u5DF2\u7ECF\u91CD\u65B0\u5F00\u59CB\u4E86\u3002")),this.progress}say(e,t={}){return this._say(e,t)}setReducedMotion(e){this.reducedMotion=!!e}dispose(){this._generation+=1,this._clearWhispers(),this._clearAurora(),this._clearAllTimers(),this._finaleScheduled=!1}async _dispatch(e){if(typeof e!="string")return!1;let t=e.trim();if(!t)return!1;this._unlockAudio();try{let i=/^ball-([0-6])$/.exec(t);if(i)return this._handleBall(Number(i[1]));let s=/^gift-([0-2])$/.exec(t);if(s)return this._handleGift(Number(s[1]));switch(t){case"star":return await this._handleStar();case"heart":case"hearts":return this._handleHearts();case"globe":case"snow":return this._handleSnow();case"light":case"lights":return this._handleLight();case"circle":return this._handleCircle();case"aurora":return this._handleAurora();case"bell":return this._handleBell();case"envelope":return await this._handleEnvelope();default:return!1}}catch(i){return this._noteError(i),!1}}async _handleStar(){if(this._wishPending||typeof this.ui?.requestWish!="function")return!1;this._wishPending=!0;let e=this._generation,t=null;try{let h=this._safe(()=>this.store?.loadWish?.())||"";t=await this.ui.requestWish(h)}catch(h){return this._noteError(h),e===this._generation&&this._safe(()=>this.ui?.toast?.("\u661F\u661F\u521A\u521A\u8D70\u795E\u4E86\uFF0C\u518D\u8BD5\u4E00\u6B21\u597D\u5417\uFF1F")),!1}finally{this._wishPending=!1}if(e!==this._generation||typeof t!="string"||!t.trim())return!1;let i=this._safe(()=>this.store?.saveWish?.(t));if(!i)return!1;this._safe(()=>this.ui?.setWishStar?.(i)),this.markFound("wish"),this._safe(()=>this.audio?.wish?.());let{width:s,height:r}=Sn(),a=s<=700,o={x:s*(a?.78:.83)+16,y:r*(a?.31:.3)+16},l={x:s*.1,y:r*.14},c={x:s*(a?.64:.72),y:r*(a?.27:.26)};return this._safe(()=>this.fx?.shootingStar?.({fromX:l.x,fromY:l.y,toX:c.x,toY:c.y})),this._safe(()=>this.fx?.stardust?.({x:o.x,y:o.y,count:18})),this._say(rl.short,{duration:Dt.wish}),!0}_handleBall(e){if(!Number.isInteger(e)||e<0||e>=Sh)return!1;let t=`ball-${e}`,i=`ballReplay-${e}`;if(this.progress.balls[e]===!0){if(!this._allow(i,Mn.ballReplay))return!1;this._safe(()=>this.audio?.uiClick?.());let r=this._screenPoint(t,null);return r&&this._safe(()=>this.fx?.sparkles?.({x:r.x,y:r.y,count:8,color:"gold"})),this._say(Kh[e],{duration:Dt.ballReplay}),!0}if(this.progress.balls[e]=!0,this._cooldowns.set(i,this._now()),this._safe(()=>this.scene?.setBallFound?.(e,!0)),this._safe(()=>this.audio?.chime?.(e)),this._say(Kh[e],{duration:Dt.ball}),this._allBallsFound()){let r=!this._envelopeUnlocked;this._envelopeUnlocked=!0,this.markFound("balls")||this._commit(),r&&(this._say(Rn.envelope,{duration:Dt.envelope,onShow:()=>this._revealEnvelope(),important:!0}),this._revealTimer=this._setTimer(()=>{this._revealTimer=null,this._revealEnvelope()},Dt.ball+Dt.gap))}else this._commit();return!0}_handleGift(e){if(!Number.isInteger(e)||e<0||e>=Bo)return!1;let t=`gift-${e}`,i=`giftReplay-${e}`,s=e===Bo-1;this._safe(()=>this.scene?.setGiftOpen?.(e,!0));let{width:r,height:a}=Sn(),o=this._screenPoint(t,{x:r*.5,y:a*.68});if(this.progress.gifts[e]===!0)return this._allow(i,Mn.giftReplay)?(this._safe(()=>this.audio?.uiClick?.()),o&&this._safe(()=>this.fx?.sparkles?.({x:o.x,y:o.y,count:10,color:"ivory"})),this._say(this._giftLine(e),{duration:s?Dt.giftFinalReplay:Dt.giftReplay}),!0):!1;this.progress.gifts[e]=!0,this._cooldowns.set(i,this._now());let l=this.progress.gifts.every(Boolean);return this._say(this._giftLine(e),{duration:s?Dt.giftFinal:Dt.gift}),this._safe(()=>this.audio?.sparkle?.()),o&&this._safe(()=>this.fx?.confetti?.({x:o.x,y:o.y,count:l?32:24})),l?this.markFound("gifts")||this._commit():this._commit(),!0}_handleHearts(){if(!this._allow("hearts",Mn.hearts))return!1;let e=this.markFound("hearts"),{width:t,height:i}=Sn(),s=this._screenPoint("heart",{x:t*.5,y:i*.52});return this._safe(()=>this.audio?.heart?.()),this._safe(()=>this.fx?.hearts?.({x:s.x,y:s.y,count:14,spread:92})),e&&this._safe(()=>this.fx?.firework?.({x:s.x,y:Math.max(72,s.y-34),count:40,heart:!0})),this._say(Rn.hearts,{duration:Dt.heart}),!0}_handleSnow(){return this._allow("snow",Mn.snow)?(this.markFound("snow"),this._safe(()=>this.scene?.triggerSnowstorm?.()),this.reducedMotion||this._safe(()=>this.view?.shake?.(.55)),this._safe(()=>this.audio?.storm?.()),this._say(Rn.snow,{duration:Dt.snow}),!0):!1}_handleLight(){if(!this._allow("lights",Mn.lights))return!1;if(this._applyPalette(this.paletteIndex+1),this.markFound("lights"))this._safe(()=>this.audio?.sparkle?.()),this._say(Rn.lights,{duration:Dt.lights});else if(this._safe(()=>this.audio?.uiClick?.()),!this._whisperActive){let t=DM[Mh[this.paletteIndex]]||Mh[this.paletteIndex];this._safe(()=>this.ui?.toast?.(`\u706F\u5149\u6362\u6210\u4E86\u300C${t}\u300D\u3002`))}return!0}_handleCircle(){if(!this._allow("circle",Mn.circle))return!1;this.markFound("circle");let{width:e,height:t}=Sn(),i=this._screenPoint("star",{x:e*.5,y:t*.18});return this._safe(()=>this.scene?.triggerCrownFlash?.()),this._safe(()=>this.audio?.sparkle?.()),i&&(this._safe(()=>this.fx?.firework?.({x:i.x,y:i.y,count:36})),this._safe(()=>this.fx?.sparkles?.({x:i.x,y:i.y,count:16,color:"gold"}))),this._say(Rn.circle,{duration:Dt.circle}),!0}_handleAurora(){if(!this._allow("aurora",Mn.aurora))return!1;let e=this._auroraActive;this.markFound("aurora"),this._activateAurora();let{width:t,height:i}=Sn(),s=this._screenPoint("star",{x:t*.5,y:i*.18});return s&&this._safe(()=>this.fx?.stardust?.({x:s.x,y:s.y,count:26})),e?this._safe(()=>this.audio?.sparkle?.()):(this._safe(()=>this.audio?.wish?.()),this._say(Rn.aurora,{duration:Dt.aurora})),!0}_handleBell(){if(!this._allow("bell",Mn.bell))return!1;this.markFound("bell");let{width:e,height:t}=Sn(),i=this._screenPoint("star",{x:e*.5,y:t*.18}),s=this._screenPoint("bell",null)||i||{x:e*.5,y:t*.55};return this._safe(()=>this.scene?.triggerDance?.(7)),this._safe(()=>this.audio?.bell?.()),this._safe(()=>this.fx?.stardust?.({x:s.x,y:s.y,count:20})),this._say(Rn.bell,{duration:Dt.bell}),!0}async _handleEnvelope(){if(!this._envelopeUnlocked||!this._allBallsFound())return this._allow("envelopeHint",Mn.envelopeHint)&&this._safe(()=>this.ui?.toast?.("\u5148\u8BA9\u4E03\u9897\u8BB8\u613F\u7403\u90FD\u4EAE\u8D77\u6765\u5427\u3002")),!1;if(this._letterPending||!this._allow("envelope",Mn.envelope)||typeof this.ui?.openLetter!="function")return!1;let e=this._generation,t=Af({to:this.data?.to,from:this.data?.from,msg:this.data?.msg});this._letterPending=!0,this._safe(()=>this.audio?.letter?.());try{await this.ui.openLetter(t)}catch(a){return this._noteError(a),e===this._generation&&this._safe(()=>this.ui?.toast?.("\u4FE1\u6682\u65F6\u6253\u4E0D\u5F00\uFF0C\u518D\u8BD5\u4E00\u6B21\u597D\u5417\uFF1F")),!1}finally{this._letterPending=!1}if(e!==this._generation)return!1;this.markFound("letter",{finaleDelay:FM,finaleDuration:Dt.finale});let{width:i,height:s}=Sn(),r=this._screenPoint("envelope",{x:i*.5,y:s*.66});return r&&this._safe(()=>this.fx?.stardust?.({x:r.x,y:r.y,count:16})),!0}_giftLine(e){let t=wf[e]||"";if(e!==Bo-1)return t;let i=Rf(this.data?.from);return t?`${t}${i}`:i}_revealEnvelope(){if(this._envelopeRevealed)return;this._envelopeRevealed=!0,this._revealTimer!=null&&(this._clearTimer(this._revealTimer),this._revealTimer=null),this._safe(()=>this.scene?.setEnvelopeVisible?.(!0)),this._safe(()=>this.audio?.sparkle?.());let{width:e,height:t}=Sn(),i=this._screenPoint("envelope",{x:e*.5,y:t*.66});i&&this._safe(()=>this.fx?.sparkles?.({x:i.x,y:i.y,count:22,color:"champagne"}))}_allBallsFound(){return this.progress.balls.length===Sh&&this.progress.balls.every(Boolean)}_applyPalette(e){let t=Mh.length,s=((Number.isFinite(e)?Math.trunc(e):0)%t+t)%t;this.paletteIndex=s;let r=Mh[s];this._safe(()=>this.scene?.setPalette?.(s));try{let a=globalThis.document?.documentElement;a?.dataset&&(a.dataset.palette=r)}catch(a){this._noteError(a)}return r}_activateAurora(){this._auroraActive=!0,this._setAuroraClass(!0),this._safe(()=>this.scene?.setGoldSnow?.(!0)),this._auroraTimer!=null&&this._clearTimer(this._auroraTimer),this._auroraTimer=this._setTimer(()=>{this._auroraTimer=null,this._deactivateAurora()},NM)}_deactivateAurora(){this._auroraActive=!1,this._setAuroraClass(!1),this._safe(()=>this.scene?.setGoldSnow?.(!1))}_clearAurora(){this._auroraTimer!=null&&(this._clearTimer(this._auroraTimer),this._auroraTimer=null),this._deactivateAurora()}_setAuroraClass(e){try{let t=globalThis.document?.getElementById?.("aurora");if(!t?.classList)return;e?t.classList.add("is-active"):t.classList.remove("is-active")}catch(t){this._noteError(t)}}_persist(){this._safe(()=>this.store?.saveProgress?.(this.progress))}_syncProgress(e){let t=typeof e=="number"?e:this._safeCount();this._safe(()=>this.ui?.updateProgress?.(this.progress,t))}_commit(){this._persist();let e=this._safeCount();return this._syncProgress(e),e}_safeCount(){try{return Number(this.store?.countFound?.(this.progress))||0}catch(e){return this._noteError(e),0}}_celebrateFinale({delay:e=Hd,duration:t=Dt.finale}={}){if(this._finaleShown||this._finaleScheduled)return;this._finaleScheduled=!0;let i=Number.isFinite(e)?Math.max(0,e):Hd;this._setTimer(()=>{if(this._finaleScheduled=!1,this._finaleShown)return;this._finaleShown=!0,this._safe(()=>this.audio?.sparkle?.());let{width:s,height:r}=Sn(),a=this._screenPoint("star",{x:s*.5,y:r*.18});a&&this._safe(()=>this.fx?.stardust?.({x:a.x,y:a.y,count:24})),this._say(Rn.finale,{duration:Number.isFinite(t)?t:Dt.finale,gap:400,important:!0})},i)}_say(e,{duration:t=Dt.ball,gap:i=Dt.gap,onShow:s=null,important:r=!1}={}){let a=typeof e=="string"?e.trim():"";if(!a||this._isWhisperPending(a))return!1;let o={text:a,duration:Math.max(1200,Number.isFinite(t)?t:Dt.ball),gap:Math.max(0,Number.isFinite(i)?i:Dt.gap),onShow:typeof s=="function"?s:null,important:!!r};if(!this._whisperActive)return this._startWhisper(o),!0;if(this._whisperQueue.length>=UM){let l=this._whisperQueue.findIndex(c=>!c.important);if(l>=0)this._whisperQueue.splice(l,1);else if(!o.important)return!1}return this._whisperQueue.push(o),!0}_isWhisperPending(e){return this._whisperActive?.text===e?!0:this._whisperQueue.some(t=>t.text===e)}_startWhisper(e){this._whisperActive=e,e.onShow&&this._safe(e.onShow),this._safe(()=>this.ui?.showWhisper?.(e.text,{duration:e.duration})),this._whisperTimer=this._setTimer(()=>{this._whisperTimer=null;let t=this._whisperQueue.shift();t?this._startWhisper(t):this._whisperActive=null},e.duration+e.gap)}_clearWhispers(){this._whisperTimer!=null&&(this._clearTimer(this._whisperTimer),this._whisperTimer=null),this._whisperQueue=[],this._whisperActive=null}_screenPoint(e,t=null,i=80){let s=null;try{s=this.scene?.getScreenPoint?.(e)??null}catch(r){this._noteError(r)}if(s&&Number.isFinite(s.x)&&Number.isFinite(s.y)&&s.visible!==!1){let{width:r,height:a}=Sn();if(s.x>=-i&&s.x<=r+i&&s.y>=-i&&s.y<=a+i)return{x:s.x,y:s.y}}return t?{...t}:null}_allow(e,t){let i=this._now(),s=this._cooldowns.get(e);return typeof s=="number"&&i-s<t?!1:(this._cooldowns.set(e,i),!0)}_now(){let e=globalThis.performance;return e&&typeof e.now=="function"?e.now():Date.now()}_unlockAudio(){try{let e=this.audio?.unlock?.();e&&typeof e.catch=="function"&&e.catch(t=>this._noteError(t))}catch(e){this._noteError(e)}}_setTimer(e,t){let i=setTimeout(()=>{this._timers.delete(i);try{e()}catch(s){this._noteError(s)}},Math.max(0,t));return this._timers.add(i),i}_clearTimer(e){e!=null&&(clearTimeout(e),this._timers.delete(e))}_clearAllTimers(){for(let e of this._timers)clearTimeout(e);this._timers.clear()}_safe(e){try{return e()}catch(t){this._noteError(t);return}}_noteError(e){if(e&&(this.lastError=e,this.onError))try{this.onError(e)}catch{}}};var OM=1.3333333333333333,Th=21,kM=30,BM=1e3/kM,zM=10,HM=3,GM=6e4,VM=3e4,b0=1e4,WM=3e3,XM=8373440,qM="./assets/gesture/vision_bundle.mjs",YM="./assets/gesture/wasm",M0="./assets/gesture/gesture_recognizer.task",ZM="rgba(232, 188, 118, 0.20)",$M="rgba(255, 236, 205, 0.88)",JM="rgba(232, 188, 118, 0.28)",KM="#fff1e6",jM="#ffd3e3",QM="#ffe6c2",eS=new Set([4,8,12,16,20]),S0=Object.freeze([[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]].map(n=>Object.freeze(n))),De=Object.freeze({UNSUPPORTED:"unsupported",INSECURE:"insecure",PERMISSION:"permission",NOTFOUND:"notfound",BUSY:"busy",MODEL:"model",ABORTED:"aborted",UNKNOWN:"unknown"}),T0=new Set(Object.values(De)),Vd=Object.freeze({unsupported:"Gesture mode is not supported in this browser.",insecure:"Camera access requires a secure (HTTPS) page.",permission:"Camera permission was denied or blocked by the browser.",notfound:"No usable camera was found on this device.",busy:"The camera is busy or could not be started. Close other apps using it and try again.",model:"The gesture tracking model could not be loaded.",aborted:"Gesture initialization was cancelled.",unknown:"Gesture mode could not be started."}),tS=Object.freeze({NotAllowedError:"permission",PermissionDeniedError:"permission",NotFoundError:"notfound",DevicesNotFoundError:"notfound",OverconstrainedError:"notfound",ConstraintNotSatisfiedError:"notfound",NotReadableError:"busy",TrackStartError:"busy",AbortError:"aborted",SecurityError:"insecure",NotSupportedError:"unsupported",TypeError:"unsupported"}),Eh=Object.freeze({onFrame:null,onProgress:null,onStatus:null});function Ah(){return typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now()}function Rh(n){let e="http://localhost/";return typeof document<"u"&&document&&typeof document.baseURI=="string"&&document.baseURI?e=document.baseURI:typeof location<"u"&&location&&typeof location.href=="string"&&location.href&&(e=location.href),new URL(n,e).href}function Ue(n,e,t){let i=T0.has(n)?n:De.UNKNOWN,s=new Error(e||Vd[i]||Vd.unknown);if(s.name="GestureServiceError",s.code=i,t!==void 0)try{s.cause=t}catch{}return s}function qn(n){return!!n&&typeof n=="object"&&typeof n.code=="string"&&T0.has(n.code)}function Ch(n){if(qn(n))return n;let e=n&&typeof n.name=="string"?n.name:"",t=tS[e]||De.UNKNOWN,i=t===De.UNKNOWN?"Camera access failed. Please try again.":Vd[t];return Ue(t,i,n)}function zo(n){if(qn(n))return n;let e=n&&typeof n.name=="string"?n.name:"";return e==="AbortError"?Ue(De.ABORTED,"The camera preview was interrupted.",n):e==="NotReadableError"||e==="TrackStartError"?Ue(De.BUSY,"The camera preview could not read the camera stream.",n):Ue(De.UNKNOWN,"The camera preview could not be started.",n)}function w0(){if(typeof AbortController=="function")return new AbortController;let n=new Set,e={aborted:!1,addEventListener(t,i){t==="abort"&&n.add(i)},removeEventListener(t,i){t==="abort"&&n.delete(i)}};return{signal:e,abort(){if(!e.aborted){e.aborted=!0;for(let t of Array.from(n))try{t()}catch{}n.clear()}}}}function Ph(n){if(!n)return;let e=[];try{typeof n.getTracks=="function"?e=n.getTracks()||[]:(typeof n.getVideoTracks=="function"&&(e=e.concat(n.getVideoTracks()||[])),typeof n.getAudioTracks=="function"&&(e=e.concat(n.getAudioTracks()||[])))}catch{e=[]}for(let t of e)try{t.stop()}catch{}}function ea(n,e){if(typeof n=="function")try{let t=n(e);t&&typeof t.then=="function"&&t.then(void 0,()=>{})}catch{}}function iS(n,e){let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}function ta(n,e={}){let{signal:t=null,timeoutMs:i=0,timeoutError:s=null,abortError:r=null,onLate:a=null}=e;return new Promise((o,l)=>{let c=!1,h=null,u=!1,d=()=>{if(h!==null&&(clearTimeout(h),h=null),t&&typeof t.removeEventListener=="function")try{t.removeEventListener("abort",_)}catch{}},f=()=>{u||typeof a!="function"||(u=!0,Promise.resolve(n).then(m=>{try{a(m)}catch{}},()=>{}))},p=(m,g)=>{c||(c=!0,d(),m?o(g):l(g))},_=()=>{f(),p(!1,r||Ue(De.ABORTED,"The operation was cancelled."))};if(t){if(t.aborted){f(),p(!1,r||Ue(De.ABORTED,"The operation was cancelled."));return}typeof t.addEventListener=="function"&&t.addEventListener("abort",_,{once:!0})}i>0&&Number.isFinite(i)&&(h=setTimeout(()=>{f(),p(!1,s||Ue(De.UNKNOWN,"The operation timed out."))},Math.max(1,i))),Promise.resolve(n).then(m=>{c||p(!0,m)},m=>{c||p(!1,m)})})}var Ih=class{constructor({video:e=null,overlay:t=null}={}){this._video=e,this._overlay=t,this._state="idle",this._generation=0,this._enablePromise=null,this._sessionAbort=null,this._callbacks={...Eh},this._visionModule=null,this._visionModulePromise=null,this._modelBytes=null,this._modelBytesPromise=null,this._recognizer=null,this._recognizerPromise=null,this._recognizerDelegate=null,this._preferCpu=!1,this._stream=null,this._track=null,this._trackEndedHandler=null,this._loopGen=null,this._loopActive=!1,this._loopScheduled=!1,this._loopTimerId=null,this._loopTimerKind=null,this._boundTick=i=>this._tick(i),this._pageHideAttached=!1,this._boundPageHide=()=>{try{this.disable()}catch{}},this._inferring=!1,this._lastInferenceAt=0,this._lastTimestamp=0,this._inferenceErrors=0,this._noHandFrames=0,this._status=null,this._stage=null,this._overlayCtx=null,this._overlayCtxFailed=!1,this._overlayDrawn=!1}get active(){return this._state==="ready"||this._state==="paused"}get ready(){return this._state==="ready"&&this._loopActive}get state(){return this._state}get delegate(){return this._recognizerDelegate}async enable(e={}){let t=this._mergeCallbacks(e);if(this._state==="starting"&&this._enablePromise)return this._enablePromise;if(this._enablePromise)try{await this._enablePromise}catch{}if(this._state==="starting"&&this._enablePromise)return this._enablePromise;if(this._state==="ready"){t&&this._emitStatusCurrent({type:"ready"});return}if(this._state==="paused"){await this.resume();return}let i=++this._generation;this._state="starting",this._sessionAbort=w0(),this._attachPageHide(),this._resetOverlaySize(),this._clearOverlay(!0),this._overlayCtxFailed=!1;let s=Promise.resolve().then(()=>this._runEnable(i)).then(()=>(this._enablePromise===s&&(this._enablePromise=null),this));return s.then(void 0,()=>{this._enablePromise===s&&(this._enablePromise=null)}),this._enablePromise=s,s}async pause(){if(this._state!=="ready")return;this._cancelLoop(),this._clearOverlay(!0);let e=this._video;if(e)try{e.pause()}catch{}this._inferring=!1,this._status=null,this._noHandFrames=0,this._state="paused"}async resume(){if(this._state!=="paused")return;let e=this._generation,t=this._sessionAbort?this._sessionAbort.signal:null,i=this._track,s=this._stream;if(!s||!i||i.readyState==="ended"||s.active===!1){let a=Ue(De.BUSY,"The camera is no longer available. Please reopen gesture mode.");throw this._failCurrentSession(a),a}try{let a=this._video;if(!a)throw Ue(De.BUSY,"The camera preview is not available.");a.muted=!0,a.playsInline=!0;let o;try{o=a.play()}catch(l){throw zo(l)}if(o&&typeof o.then=="function")try{await ta(o,{signal:t,timeoutMs:b0,timeoutError:Ue(De.BUSY,"The camera preview did not start in time."),abortError:Ue(De.ABORTED,"Gesture resume was cancelled.")})}catch(l){throw qn(l)?l:zo(l)}if(e!==this._generation)throw Ue(De.ABORTED,"Gesture resume was cancelled.");if(i.readyState==="ended")throw Ue(De.BUSY,"The camera is no longer available. Please reopen gesture mode.");this._inferring=!1,this._inferenceErrors=0,this._noHandFrames=0,this._lastInferenceAt=0,this._status="ready",this._state="ready",this._startLoop(e),this._emitStatus(e,{type:"ready"})}catch(a){if(e!==this._generation)throw Ue(De.ABORTED,"Gesture resume was cancelled.");let o=qn(a)?a:zo(a);throw this._failCurrentSession(o),o}}disable(){let e=this._state!=="idle"||this._stream!==null||this._loopActive,t=this._callbacks,i=this._sessionAbort;if(this._sessionAbort=null,this._generation++,this._modelBytesPromise=null,i)try{i.abort()}catch{}this._teardown(),this._callbacks={...Eh},e&&ea(t&&t.onStatus,{type:"stopped"})}_mergeCallbacks(e){let t=e&&typeof e=="object"?e:{},i=this._callbacks||Eh,s={onFrame:typeof t.onFrame=="function"?t.onFrame:i.onFrame||null,onProgress:typeof t.onProgress=="function"?t.onProgress:i.onProgress||null,onStatus:typeof t.onStatus=="function"?t.onStatus:i.onStatus||null};return this._callbacks=s,s.onFrame!==i.onFrame||s.onProgress!==i.onProgress||s.onStatus!==i.onStatus}_emitFrame(e,t){e===this._generation&&ea(this._callbacks&&this._callbacks.onFrame,t)}_emitProgress(e,t){e===this._generation&&ea(this._callbacks&&this._callbacks.onProgress,t)}_emitStatus(e,t){e===this._generation&&ea(this._callbacks&&this._callbacks.onStatus,t)}_emitStatusCurrent(e){ea(this._callbacks&&this._callbacks.onStatus,e)}_ensureCurrent(e){if(e!==this._generation)throw Ue(De.ABORTED,"Gesture initialization was cancelled.")}_remainingModelMs(e){let t=e-Ah();if(t<=0)throw Ue(De.MODEL,"Loading the hand model timed out.");return t}_checkEnvironment(){if(typeof window>"u"||typeof document>"u"||!this._video)throw Ue(De.UNSUPPORTED,"Gesture mode is not available in this environment.");if(window.isSecureContext===!1)throw Ue(De.INSECURE,"Camera access requires a secure (HTTPS) page.");let e=typeof navigator<"u"?navigator:null,t=e&&e.mediaDevices;if(!t||typeof t.getUserMedia!="function"){let i=typeof location<"u"?location:null,s=!!i&&i.protocol==="http:"&&!/^(localhost|127\.0\.0\.1|\[::1\])$/i.test(i.hostname||"");throw window.isSecureContext===void 0&&s?Ue(De.INSECURE,"Camera access requires a secure (HTTPS) page."):Ue(De.UNSUPPORTED,"This browser does not support camera access.")}if(typeof WebAssembly>"u")throw Ue(De.UNSUPPORTED,"This browser does not support WebAssembly, which gesture tracking needs.")}_attachPageHide(){if(!this._pageHideAttached&&typeof window<"u"&&typeof window.addEventListener=="function")try{window.addEventListener("pagehide",this._boundPageHide),this._pageHideAttached=!0}catch{}}_detachPageHide(){if(this._pageHideAttached&&(this._pageHideAttached=!1,typeof window<"u"&&typeof window.removeEventListener=="function"))try{window.removeEventListener("pagehide",this._boundPageHide)}catch{}}async _runEnable(e){let t=this._sessionAbort,i=t?t.signal:null,s=Ah()+GM;try{this._ensureCurrent(e),this._stage="environment",this._checkEnvironment(),this._ensureCurrent(e),this._stage="model",this._emitProgress(e,{phase:"model",progress:.02,label:"Loading gesture engine\u2026"}),this._ensureCurrent(e);let r=await this._loadVisionModule(e,i,this._remainingModelMs(s));this._ensureCurrent(e),this._emitProgress(e,{phase:"model",progress:.12,label:"Loading hand tracking model\u2026"}),this._ensureCurrent(e);let a=await this._loadModelBytes(e,i,this._remainingModelMs(s));this._ensureCurrent(e),this._emitProgress(e,{phase:"model",progress:.78,label:"Preparing hand tracking\u2026"}),this._ensureCurrent(e),await this._getRecognizer(e,r,a,i,this._remainingModelMs(s)),this._ensureCurrent(e),this._emitProgress(e,{phase:"model",progress:1,label:"Hand tracking ready"}),this._ensureCurrent(e),this._stage="camera",this._emitProgress(e,{phase:"camera",progress:.05,label:"Requesting camera permission\u2026"}),this._ensureCurrent(e),await this._openCamera(e),this._ensureCurrent(e),this._emitProgress(e,{phase:"camera",progress:1,label:"Camera ready"}),this._ensureCurrent(e),this._inferring=!1,this._inferenceErrors=0,this._noHandFrames=0,this._lastInferenceAt=0,this._status="ready",this._state="ready",this._stage=null,this._startLoop(e),this._emitStatus(e,{type:"ready"}),this._ensureCurrent(e)}catch(r){if(e!==this._generation)throw Ue(De.ABORTED,"Gesture initialization was cancelled.");let a=this._normalizeEnableError(r);throw this._failCurrentSession(a),a}}_normalizeEnableError(e){return qn(e)?e:this._stage==="model"?Ue(De.MODEL,"The hand tracking model could not be loaded.",e):this._stage==="camera"?Ch(e):Ue(De.UNKNOWN,"Gesture mode could not be started.",e)}async _loadVisionModule(e,t,i){if(this._visionModule)return this._visionModule;let s=this._visionModulePromise;if(!s){s=(async()=>{let a;try{a=Rh(qM)}catch(l){throw Ue(De.MODEL,"The gesture engine URL could not be resolved.",l)}let o;try{o=await import(a)}catch(l){throw Ue(De.MODEL,"The gesture engine could not be loaded.",l)}if(!o||typeof o.GestureRecognizer!="function"||!o.FilesetResolver)throw Ue(De.MODEL,"The gesture engine is missing required exports.");return this._visionModule=o,o})(),this._visionModulePromise=s;let r=()=>{this._visionModulePromise===s&&(this._visionModulePromise=null)};s.then(r,r)}return ta(s,{signal:t,timeoutMs:i,timeoutError:Ue(De.MODEL,"Loading the gesture engine timed out."),abortError:Ue(De.ABORTED,"Gesture initialization was cancelled.")})}async _loadModelBytes(e,t,i){if(this._modelBytes)return this._emitProgress(e,{phase:"model",progress:.3,label:"Hand model ready"}),this._modelBytes;let s=this._modelBytesPromise;if(!s){s=this._fetchModelBytes(e,t,i),this._modelBytesPromise=s;let r=()=>{this._modelBytesPromise===s&&(this._modelBytesPromise=null)};s.then(r,r)}return ta(s,{signal:t,timeoutMs:i+100,timeoutError:Ue(De.MODEL,"Loading the hand model timed out."),abortError:Ue(De.ABORTED,"Gesture initialization was cancelled.")})}async _fetchModelBytes(e,t,i){let s;try{s=Rh(M0)}catch{return null}if(this._emitProgress(e,{phase:"model",progress:.16,label:"Downloading hand model\u2026"}),typeof fetch!="function")return null;let r=w0(),a=!1,o=()=>{try{r.abort()}catch{}};if(t){if(t.aborted)throw Ue(De.ABORTED,"Gesture initialization was cancelled.");typeof t.addEventListener=="function"&&t.addEventListener("abort",o,{once:!0})}let l=setTimeout(()=>{a=!0;try{r.abort()}catch{}},Math.max(1,i));try{let c;try{c=await fetch(s,{signal:r.signal,credentials:"same-origin"})}catch(f){if(a)throw Ue(De.MODEL,"Loading the hand model timed out.",f);if(t&&t.aborted)throw Ue(De.ABORTED,"Gesture initialization was cancelled.",f);return null}if(!c||!c.ok)return null;let h=c.headers&&typeof c.headers.get=="function"?Number(c.headers.get("content-length")):NaN,u=Number.isFinite(h)&&h>0?h:XM,d;if(c.body&&typeof c.body.getReader=="function"){let f=c.body.getReader(),p=[],_=0,m=0;try{for(;;){let{done:g,value:v}=await f.read();if(g)break;if(v&&v.byteLength){p.push(v),_+=v.byteLength;let M=Math.min(1,_/Math.max(1,u));(M-m>=.04||M>=1)&&(m=M,this._emitProgress(e,{phase:"model",progress:.16+M*.58,label:"Downloading hand model\u2026"}))}}}catch(g){if(a)throw Ue(De.MODEL,"Loading the hand model timed out.",g);if(t&&t.aborted)throw Ue(De.ABORTED,"Gesture initialization was cancelled.",g);return null}if(_<=0)return null;d=iS(p,_)}else{let f=await c.arrayBuffer();d=new Uint8Array(f)}return!d||d.byteLength<1024?null:(this._modelBytes=d,this._emitProgress(e,{phase:"model",progress:.74,label:"Hand model downloaded"}),d)}finally{if(clearTimeout(l),t&&typeof t.removeEventListener=="function")try{t.removeEventListener("abort",o)}catch{}}}async _getRecognizer(e,t,i,s,r){if(this._recognizer)return this._emitProgress(e,{phase:"model",progress:.96,label:"Hand tracking ready"}),this._recognizer;let a=this._recognizerPromise;if(a)this._emitProgress(e,{phase:"model",progress:.84,label:"Preparing hand tracking\u2026"});else{a=this._createRecognizer(e,t,i),this._recognizerPromise=a;let o=()=>{this._recognizerPromise===a&&(this._recognizerPromise=null)};a.then(o,o)}try{let o=await ta(a,{signal:s,timeoutMs:r,timeoutError:Ue(De.MODEL,"Preparing hand tracking timed out."),abortError:Ue(De.ABORTED,"Gesture initialization was cancelled.")});return this._emitProgress(e,{phase:"model",progress:.96,label:"Hand tracking ready"}),o}catch(o){throw qn(o)?o:Ue(De.MODEL,"The hand tracking model could not be started.",o)}}async _createRecognizer(e,t,i){let s;try{s=Rh(YM).replace(/\/+$/,"")}catch(f){throw Ue(De.MODEL,"The hand tracking WASM path could not be resolved.",f)}let r;try{if(r=await t.FilesetResolver.forVisionTasks(s),!r)throw new Error("Empty WASM fileset.")}catch(f){throw Ue(De.MODEL,"The hand tracking engine (WebAssembly) could not be loaded.",f)}let a=Rh(M0),o=!!i&&i.byteLength>0,l=f=>{let p={delegate:f};return o?p.modelAssetBuffer=i:p.modelAssetPath=a,{baseOptions:p,runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}},c=async f=>(this._emitProgress(e,{phase:"model",progress:f==="GPU"?.84:.9,label:f==="GPU"?"Starting hand tracking (GPU)\u2026":"Starting hand tracking (CPU)\u2026"}),t.GestureRecognizer.createFromOptions(r,l(f))),h=null,u="CPU",d=null;if(!this._preferCpu)try{h=await c("GPU"),u="GPU"}catch(f){d=f,this._preferCpu=!0}if(!h)try{h=await c("CPU"),u="CPU"}catch(f){throw Ue(De.MODEL,"The hand tracking model could not be started.",f||d)}if(!h||typeof h.recognizeForVideo!="function"){try{h&&typeof h.close=="function"&&h.close()}catch{}throw Ue(De.MODEL,"The hand tracking model could not be started.")}return this._recognizer=h,this._recognizerDelegate=u,h}_discardRecognizer(){let e=this._recognizer;if(this._recognizer=null,this._recognizerDelegate=null,e&&typeof e.close=="function")try{e.close()}catch{}}_cameraConstraints(){return{video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30,max:30}},audio:!1}}async _openCamera(e){let t=this._sessionAbort,i=t?t.signal:null,s=typeof navigator<"u"?navigator:null,r=s&&s.mediaDevices;if(!r||typeof r.getUserMedia!="function")throw Ue(De.UNSUPPORTED,"This browser does not support camera access.");let a;try{a=r.getUserMedia(this._cameraConstraints())}catch(h){throw Ch(h)}let o=null;try{o=await ta(a,{signal:i,timeoutMs:VM,timeoutError:Ue(De.BUSY,"The camera did not respond in time."),abortError:Ue(De.ABORTED,"Gesture initialization was cancelled."),onLate:h=>Ph(h)})}catch(h){throw qn(h)?h:Ch(h)}if(e!==this._generation||i&&i.aborted)throw Ph(o),Ue(De.ABORTED,"Gesture initialization was cancelled.");let l=null,c=null;try{if(l=typeof o.getVideoTracks=="function"&&o.getVideoTracks()[0]||null,!l)throw Ue(De.NOTFOUND,"No camera video track was found.");c=()=>{e!==this._generation||this._stream!==o||this._handleTrackEnded(e)},typeof l.addEventListener=="function"?l.addEventListener("ended",c):l.onended=c,this._stream=o,this._track=l,this._trackEndedHandler=c;let h=this._video;if(!h)throw Ue(De.UNSUPPORTED,"Video element is not available.");if(h.muted=!0,h.playsInline=!0,typeof h.setAttribute=="function")try{h.setAttribute("playsinline",""),h.setAttribute("muted","")}catch{}h.srcObject=o,this._emitProgress(e,{phase:"camera",progress:.5,label:"Starting camera preview\u2026"}),this._ensureCurrent(e);let u;try{u=h.play()}catch(d){throw zo(d)}if(u&&typeof u.then=="function")try{await ta(u,{signal:i,timeoutMs:b0,timeoutError:Ue(De.BUSY,"The camera preview did not start in time."),abortError:Ue(De.ABORTED,"Gesture initialization was cancelled.")})}catch(d){throw qn(d)?d:zo(d)}if(this._ensureCurrent(e),this._emitProgress(e,{phase:"camera",progress:.8,label:"Waiting for the first camera frame\u2026"}),this._ensureCurrent(e),await this._waitForVideoReady(i,WM),this._ensureCurrent(e),l.readyState==="ended")throw Ue(De.BUSY,"The camera stopped unexpectedly. Please reopen gesture mode.");return o}catch(h){if(l&&c){if(typeof l.removeEventListener=="function")try{l.removeEventListener("ended",c)}catch{}else if(l.onended===c)try{l.onended=null}catch{}}if(this._stream===o&&(this._stream=null,this._track=null,this._trackEndedHandler=null),this._video&&this._video.srcObject===o){try{this._video.pause()}catch{}try{this._video.srcObject=null}catch{}}throw Ph(o),this._clearOverlay(!0),qn(h)?h:Ch(h)}}_isVideoReady(e){return!(!e||!(Number(e.videoWidth)>0&&Number(e.videoHeight)>0)||typeof e.readyState=="number"&&e.readyState<2)}_waitForVideoReady(e,t){let i=this._video;return!i||this._isVideoReady(i)?Promise.resolve():new Promise((s,r)=>{let a=!1,o=[],l=d=>{if(!a){a=!0;for(let f of o)try{f()}catch{}d?r(d):s()}},c=()=>{this._isVideoReady(i)?l():i.ended&&l(Ue(De.BUSY,"The camera stream ended before any frames arrived."))};if(typeof i.addEventListener=="function")for(let d of["loadedmetadata","loadeddata","canplay","playing","resize","timeupdate"])i.addEventListener(d,c),o.push(()=>{try{i.removeEventListener(d,c)}catch{}});let h=setInterval(c,60);o.push(()=>clearInterval(h));let u=setTimeout(()=>l(Ue(De.BUSY,"The camera did not start producing frames in time.")),Math.max(1,t));if(o.push(()=>clearTimeout(u)),e){if(e.aborted){l(Ue(De.ABORTED,"Gesture initialization was cancelled."));return}if(typeof e.addEventListener=="function"){let d=()=>l(Ue(De.ABORTED,"Gesture initialization was cancelled."));e.addEventListener("abort",d,{once:!0}),o.push(()=>{try{e.removeEventListener("abort",d)}catch{}})}}c()})}_handleTrackEnded(e){e===this._generation&&(this._state!=="ready"&&this._state!=="paused"||this._failCurrentSession(Ue(De.BUSY,"The camera stopped unexpectedly. Please reopen gesture mode.")))}_stopCamera(){let e=this._stream,t=this._track,i=this._trackEndedHandler;if(this._stream=null,this._track=null,this._trackEndedHandler=null,t&&i){if(typeof t.removeEventListener=="function")try{t.removeEventListener("ended",i)}catch{}else if(t.onended===i)try{t.onended=null}catch{}}e&&Ph(e);let s=this._video;if(s){try{s.pause()}catch{}try{s.srcObject=null}catch{}}}_teardown(){this._cancelLoop(),this._stopCamera(),this._clearOverlay(!0),this._detachPageHide(),this._inferring=!1,this._noHandFrames=0,this._inferenceErrors=0,this._lastInferenceAt=0,this._status=null,this._stage=null,this._state!=="idle"&&(this._state="idle")}_failCurrentSession(e){let t=this._callbacks,i=this._sessionAbort;if(this._sessionAbort=null,this._generation++,this._modelBytesPromise=null,i)try{i.abort()}catch{}this._teardown(),this._callbacks={...Eh},ea(t&&t.onStatus,{type:"error",code:e.code,message:e.message})}_startLoop(e){this._loopGen=e,this._loopActive=!0,this._loopScheduled=!1,this._loopTimerId=null,this._loopTimerKind=null,this._scheduleNextFrame()}_cancelLoop(){this._loopActive=!1,this._loopScheduled=!1,this._loopGen=null;let e=this._loopTimerId,t=this._loopTimerKind;if(this._loopTimerId=null,this._loopTimerKind=null,e!=null)try{t==="raf"&&typeof cancelAnimationFrame=="function"?cancelAnimationFrame(e):t==="timeout"&&clearTimeout(e)}catch{}}_scheduleNextFrame(){!this._loopActive||this._loopScheduled||this._state!=="ready"||this._loopGen===this._generation&&(this._loopScheduled=!0,typeof requestAnimationFrame=="function"?(this._loopTimerKind="raf",this._loopTimerId=requestAnimationFrame(this._boundTick)):(this._loopTimerKind="timeout",this._loopTimerId=setTimeout(()=>this._boundTick(Ah()),16)))}_tick(e){if(this._loopScheduled=!1,this._loopTimerId=null,this._loopTimerKind=null,!this._loopActive||this._state!=="ready")return;let t=this._loopGen;if(t!==this._generation)return;this._scheduleNextFrame();let i=typeof e=="number"&&Number.isFinite(e)?e:Ah();if(this._lastInferenceAt&&i-this._lastInferenceAt<BM-1.5||this._inferring||typeof document<"u"&&document.hidden)return;let s=this._video;if(!s||!this._isVideoReady(s)||s.paused||s.ended)return;let r=this._recognizer;if(!r||typeof r.recognizeForVideo!="function")return;let a=Math.max(Math.round(i),this._lastTimestamp+1);this._lastTimestamp=a,this._lastInferenceAt=i,this._inferring=!0;let o;try{o=r.recognizeForVideo(s,a)}catch(l){this._inferring=!1,this._handleInferenceFailure(t,l);return}if(o&&typeof o.then=="function"){o.then(l=>{try{t===this._generation&&this._processResult(t,l,a)}catch{}finally{t===this._generation&&(this._inferring=!1)}},l=>{t===this._generation&&(this._inferring=!1,this._handleInferenceFailure(t,l))});return}this._inferring=!1,this._processResult(t,o,a)}_handleInferenceFailure(e,t){if(e!==this._generation||(this._inferenceErrors++,this._inferenceErrors<HM))return;this._recognizerDelegate==="GPU"&&(this._preferCpu=!0),this._discardRecognizer(),this._failCurrentSession(Ue(De.MODEL,"Gesture recognition stopped unexpectedly.",t))}_processResult(e,t,i){if(e!==this._generation||this._state!=="ready")return;let s=this._video,r=s&&Number(s.videoWidth)||0,a=s&&Number(s.videoHeight)||0,o=r>0&&a>0?r/a:OM,l=null,c=t&&Array.isArray(t.landmarks)?t.landmarks:null;if(c&&c.length>0){let d=c[0];Array.isArray(d)&&d.length>=Th&&(l=d)}let h="None",u=0;if(l){let d=t&&Array.isArray(t.gestures)?t.gestures:null;if(d&&d.length>0&&Array.isArray(d[0])&&d[0].length>0){let f=d[0][0];for(let p of d[0])p&&typeof p.score=="number"&&f&&typeof f.score=="number"&&p.score>f.score&&(f=p);f&&typeof f.categoryName=="string"&&f.categoryName&&(h=f.categoryName),f&&typeof f.score=="number"&&Number.isFinite(f.score)&&(u=f.score)}}if(this._inferenceErrors=0,l){if(this._noHandFrames=0,this._status!=="tracking"&&(this._status="tracking",this._emitStatus(e,{type:"tracking"}),e!==this._generation||this._state!=="ready"))return}else if(this._noHandFrames++,this._status!=="lost"&&this._noHandFrames>=zM&&(this._status="lost",this._emitStatus(e,{type:"lost"}),e!==this._generation||this._state!=="ready"))return;l?this._drawSkeleton(l):this._clearOverlay(!1),!(e!==this._generation||this._state!=="ready")&&this._emitFrame(e,{label:h,score:u,landmarks:l,aspect:o,timestamp:i})}_resetOverlaySize(){let e=this._overlay;if(e)try{e.width!==320&&(e.width=320),e.height!==240&&(e.height=240)}catch{}}_getOverlayContext(){if(this._overlayCtx)return this._overlayCtx;if(this._overlayCtxFailed||!this._overlay)return null;try{let e=typeof this._overlay.getContext=="function"?this._overlay.getContext("2d"):null;e?this._overlayCtx=e:this._overlayCtxFailed=!0}catch{this._overlayCtxFailed=!0}return this._overlayCtx}_clearOverlay(e){let t=this._overlay;if(!t){this._overlayDrawn=!1;return}if(!e&&!this._overlayDrawn)return;this._overlayDrawn=!1;let i=this._getOverlayContext();if(i)try{i.clearRect(0,0,t.width||320,t.height||240)}catch{}}_drawSkeleton(e){let t=this._overlay;if(!t)return;let i=this._getOverlayContext();if(!i)return;let s=t.width||320,r=t.height||240,a=new Array(Th);for(let o=0;o<Th;o++){let l=e[o]||{},c=Number.isFinite(l.x)?l.x:.5,h=Number.isFinite(l.y)?l.y:.5;a[o]={x:(1-c)*s,y:h*r}}try{i.clearRect(0,0,s,r),i.save(),i.lineCap="round",i.lineJoin="round",i.strokeStyle=ZM,i.lineWidth=5,i.beginPath();for(let[o,l]of S0){let c=a[o],h=a[l];!c||!h||(i.moveTo(c.x,c.y),i.lineTo(h.x,h.y))}i.stroke(),i.strokeStyle=$M,i.lineWidth=1.6,i.beginPath();for(let[o,l]of S0){let c=a[o],h=a[l];!c||!h||(i.moveTo(c.x,c.y),i.lineTo(h.x,h.y))}i.stroke();for(let o=0;o<Th;o++){let l=a[o],c=eS.has(o),h=o===0;i.fillStyle=JM,i.beginPath(),i.arc(l.x,l.y,h?4.6:3.8,0,Math.PI*2),i.fill(),i.fillStyle=c?jM:h?QM:KM,i.beginPath(),i.arc(l.x,l.y,c?2.6:h?3:2.2,0,Math.PI*2),i.fill()}i.restore(),this._overlayDrawn=!0}catch{this._overlayDrawn=!0}}};var nS=180/Math.PI,E0=1e-9,A0=.001,Yn=0,sS=1,Wd=2,R0=3,ia=4,Nh=5,rS=6,aS=7,Ho=8,Lh=9,oS=10,lS=11,cS=12,Xd=13,hS=14,uS=15,dS=16,qd=17,fS=18,pS=19,C0=20,mS=80,gS=1.02,_S=100,xS=1.45,vS=.55,yS=.35,bS=.65;function MS(n,e){return typeof n=="number"&&Number.isFinite(n)&&n>0?n:e}function ms(n,e,t){let i=(n.x-e.x)*t,s=n.y-e.y;return Math.hypot(i,s)}function Fh(n,e,t,i){let s=(n.x-e.x)*i,r=n.y-e.y,a=(t.x-e.x)*i,o=t.y-e.y,l=Math.hypot(s,r),c=Math.hypot(a,o);if(l<=E0||c<=E0)return 0;let h=(s*a+r*o)/(l*c);return h>1?h=1:h<-1&&(h=-1),Math.acos(h)*nS}function Dh(n,e,t,i,s,r){let a=180-Fh(n[e],n[t],n[i],r),o=180-Fh(n[t],n[i],n[s],r);if(a+o>mS)return!1;let l=ms(n[Yn],n[t],r);return ms(n[Yn],n[s],r)>=l*gS}function SS(n,e,t){let i=180-Fh(n[sS],n[Wd],n[R0],e),s=180-Fh(n[Wd],n[R0],n[ia],e);if(i+s>_S)return!1;let r=ms(n[Yn],n[Wd],e);return ms(n[Yn],n[ia],e)<r*xS?!1:ms(n[ia],n[Nh],e)/t>=vS}function I0(n,e=4/3){if(!Array.isArray(n)||n.length<21)throw new TypeError("handMetrics expects an array of 21 hand landmarks");for(let v=0;v<21;v+=1){let M=n[v];if(!M||!Number.isFinite(M.x)||!Number.isFinite(M.y))throw new TypeError(`handMetrics landmark ${v} must have finite x and y`)}let t=n,i=MS(e,4/3),s=ms(t[Yn],t[Lh],i),r=s>A0?s:A0,a=(t[Yn].x+t[Nh].x+t[Lh].x+t[Xd].x+t[qd].x)/5,o=(t[Yn].y+t[Nh].y+t[Lh].y+t[Xd].y+t[qd].y)/5,l=ms(t[ia],t[Ho],i)/r,c=ms(t[Ho],t[C0],i)/r,h={thumb:SS(t,i,r),index:Dh(t,Nh,rS,aS,Ho,i),middle:Dh(t,Lh,oS,lS,cS,i),ring:Dh(t,Xd,hS,uS,dS,i),pinky:Dh(t,qd,fS,pS,C0,i)},d=!h.index&&!h.middle&&!h.ring&&!h.pinky,f=!d&&l<=yS,p=h.index&&!h.middle&&!h.ring&&!h.pinky,_=h.index&&h.middle&&!h.ring&&!h.pinky,m=h.thumb&&h.index&&h.pinky&&!h.middle&&!h.ring,g=h.index&&h.middle&&h.ring&&h.pinky&&c>=bS&&!f;return{palm:{x:a,y:o},indexTip:{x:t[Ho].x,y:t[Ho].y},thumbTip:{x:t[ia].x,y:t[ia].y},wrist:{x:t[Yn].x,y:t[Yn].y},handScale:r,pinchRatio:l,spread:c,fingers:h,pinch:f,fist:d,pointing:p,openPalm:g,victory:_,ily:m}}function P0(n){let e={x:n.x,y:n.y};return Number.isFinite(n.z)&&(e.z=n.z),e}function L0(n,e,t){if(e==null)return n==null?null:P0(n);if(n==null)return P0(e);let i=Number.isFinite(t)?Math.min(1,Math.max(0,t)):.5,s={x:n.x+(e.x-n.x)*i,y:n.y+(e.y-n.y)*i},r=n.z,a=e.z;if(Number.isFinite(r)||Number.isFinite(a)){let o=Number.isFinite(r)?r:0,l=Number.isFinite(a)?a:0;s.z=o+(l-o)*i}return s}function D0(n,e,{mirror:t=!0}={}){let i=e.width,s=e.height;return{x:t?(1-n.x)*i:n.x*i,y:n.y*s}}var mt=n=>document.getElementById(n),$n=(n,e,t)=>Math.min(t,Math.max(e,n)),er=()=>performance.now(),z0=()=>new Promise(n=>requestAnimationFrame(n)),Zd=n=>(n&&typeof n.catch=="function"&&n.catch(()=>{}),n),$d=window.matchMedia("(prefers-reduced-motion: reduce)"),js=new URLSearchParams(window.location.search),ef=js.has("test"),H0=["high","medium","low"].includes(js.get("quality"))?js.get("quality"):null;km();document.documentElement.classList.remove("no-js");document.documentElement.dataset.palette="rose";function wS(){let n=Number(navigator.deviceMemory||8),e=Number(navigator.hardwareConcurrency||8),t=window.matchMedia("(pointer: coarse)").matches,i=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent);return n<=2||e<=2?"low":t||i||n<=4?"medium":"high"}function tf(n){let e=mt("cover");e&&(e.hidden=!0);let t=mt("webgl-fallback");if(t){let r=t.querySelector("h2"),a=t.querySelector("p:not(.eyebrow):not(.fallback__note)");n&&(r&&(r.textContent="\u5149\u7EBF\u6682\u65F6\u8D70\u795E\u4E86"),a&&(a.textContent=n)),t.hidden=!1}let i=mt("app");i&&(i.inert=!0);let s=document.querySelector(".skip-link");s&&s.setAttribute("href","#webgl-fallback"),t&&(t.setAttribute("tabindex","-1"),t.focus?.({preventScroll:!0}))}var an=Tf(window.location.search),$o=new ch(an.to),TS=$d.matches,ua=H0||(ef?"high":wS()),ES=!H0&&!ef,gi=TS,Pi=mt("scene"),Je;try{Je=new gh({canvas:Pi,quality:ua,reducedMotion:gi}),Je.resize(window.innerWidth,window.innerHeight)}catch(n){throw console.warn("WebGL scene could not start.",n),tf("\u8FD9\u53F0\u8BBE\u5907\u6216\u6D4F\u89C8\u5668\u6682\u65F6\u6253\u4E0D\u5F00 3D \u573A\u666F\u3002\u8BF7\u7528\u6700\u65B0\u7248\u7684 Chrome\u3001Edge \u6216 Safari \u518D\u8BD5\u4E00\u6B21\u3002"),n}Pi.style.touchAction="none";Pi.addEventListener("webglcontextlost",n=>{n.preventDefault(),Xh=!0;try{Zh({silent:!0}),Zd(Ut.suspend())}catch{}tf("\u8FD9\u68F5\u6811\u7684\u5149\u6682\u65F6\u8D70\u4E22\u4E86\u3002\u5237\u65B0\u4E00\u4E0B\u9875\u9762\uFF0C\u5B83\u5C31\u4F1A\u56DE\u6765\u3002")});var rt=new _h(Je.camera,{width:window.innerWidth,height:window.innerHeight,reducedMotion:gi,autoRotate:!1,onCircle:()=>{ti&&!oi&&_i?.triggerAction("circle")}}),nf=()=>Math.min(window.devicePixelRatio||1,ua==="low"?1:1.6),Jn=new xh(mt("fx"),{reducedMotion:gi});Jn.resize(window.innerWidth,window.innerHeight,nf());var Ut=new yh,Oh=mt("sound-btn"),kh=mt("cover-sound-btn"),N0=mt("cover-sound-label"),Wh=mt("gesture-btn"),wt=mt("gesture-panel"),F0=mt("gesture-chip"),Zn=mt("camera-loading-text"),rn=mt("gesture-cursor"),AS=mt("gesture-canvas"),RS=mt("gesture-video"),CS=mt("camera-dialog"),PS=mt("enter-btn"),IS=mt("brand"),LS=mt("hints-btn"),DS=mt("reset-view-btn"),Js=mt("gesture-collapse-btn"),NS=mt("gesture-close-btn"),FS=mt("enable-camera-btn"),U0=Array.from(document.querySelectorAll(".sensitivity__btn")),ti=!1,qo=!1,oi=!1,_i=null;var Xh=!1;function da(){let n=Jo??tl??null;n!==O0&&(O0=n,Je.setHover(n))}var tl=null,Jo=null,O0=null,wi=!1,Zs=new Set,Ci=new Map,Qs=!1,Ko=!1,$s=null;function wn(){rt.setAutoRotate(ti&&!oi&&!mi&&!qi&&!gi)}function sf(){let n=!Ut.muted;Oh&&(Oh.setAttribute("aria-pressed",String(n)),Oh.setAttribute("aria-label",n?"\u5173\u95ED\u58F0\u97F3":"\u5F00\u542F\u58F0\u97F3")),kh&&(kh.setAttribute("aria-pressed",String(n)),kh.setAttribute("aria-label",n?"\u5173\u95ED\u97F3\u4E50":"\u5F00\u542F\u97F3\u4E50")),N0&&(N0.textContent=n?"\u97F3\u4E50 \xB7 \u5F00":"\u97F3\u4E50 \xB7 \u5173")}async function G0(n){try{n?(await Ut.unlock(),Ut.setMuted(!1),ti&&await Ut.startMusic()):Ut.setMuted(!0)}catch{}sf()}Oh?.addEventListener("click",()=>{G0(Ut.muted)});kh?.addEventListener("click",()=>{G0(Ut.muted)});sf();var vt=new bh({data:an,onReset:()=>_i?.reset(),onHotspotActivate:n=>af(n),onWishStarActivate:()=>{_i&&_i.trigger("star")}});_i=new wh({scene:Je,view:rt,ui:vt,fx:Jn,audio:Ut,store:$o,data:an,reducedMotion:gi});vt.initHotspots(Je.getPickableMeta());vt.syncHotspots(Je.getPickableMeta());var US=new Map(Je.getPickableMeta().map(n=>[n.id,n.label]));window.addEventListener("gift:modalchange",n=>{let e=!!n.detail?.open;oi!==e&&(oi=e,oi&&(wi&&(rt.endDrag(),wi=!1),lf(),Ks(),Tn=!!(mi||qi),sn=0),wn())});var qh=1/0;async function rf(){if(ti||qo)return;qo=!0,document.body.classList.add("unfolding"),rt.setAutoRotate(!1),rt.reset(),Ut.unlock().then(()=>Ut.muted?null:Ut.startMusic()).catch(()=>{});let n=vt.enterApp();if(an.isPersonalized&&(await n,mt("app").inert=!0,await Om(an,gi),mt("app").inert=!1),qh=performance.now(),await n,ti=!0,qo=!1,mt("app").dataset.entered="true",!gi)for(;Je.progress<1&&!Xh;)await z0();document.body.classList.remove("unfolding"),wn(),vt.showWhisper("\u6811\u4E3A\u4F60\u4EAE\u4E86\u3002\u8F7B\u89E6\u6302\u9970\uFF0C\u627E\u627E\u5341\u4E2A\u5C0F\u79D8\u5BC6\u3002",{duration:2700}),setTimeout(()=>vt.hideStageNote(),5500);let e=Je.getScreenPoint("star");e?.visible&&Jn.stardust({x:e.x,y:e.y,count:26,radius:130})}document.body.classList.add("unfolding");if(!an.isPersonalized&&!gi){let n=function(){if(document.hidden){document.addEventListener("visibilitychange",n,{once:!0});return}!ti&&!qo&&(rf(),window.addEventListener("pointerdown",()=>{Ut.muted||Ut.unlock().then(()=>Ut.startMusic()).catch(()=>{})},{once:!0}))};requestAnimationFrame(()=>setTimeout(n,3200))}PS?.addEventListener("click",()=>{rf()});LS?.addEventListener("click",n=>{vt.openHints(n.currentTarget),vt.hideStageNote()});DS?.addEventListener("click",()=>{rt.reset(),vt.hideStageNote()});mt("sound-btn")?.addEventListener("keydown",n=>n.stopPropagation());function af(n){!ti||oi||(vt.hideStageNote(),tl=null,Jo=null,da(),Ut.unlock().catch(()=>{}),_i.trigger(n))}function V0(){vt.hideStageNote()}function Jd(n,e){return Math.hypot(n.x-e.x,n.y-e.y)}function OS(){let n=Array.from(Ci.values());$s=n.length>=2?{distance:Math.max(1,Jd(n[0],n[1]))}:null,Qs=!1,rt.endDrag()}function kS(){wi&&(rt.endDrag(),wi=!1)}Pi.addEventListener("pointerdown",n=>{if(!(!ti||oi)&&!(n.pointerType==="mouse"&&n.button!==0)){V0(),Ci.set(n.pointerId,{x:n.clientX,y:n.clientY});try{Pi.setPointerCapture(n.pointerId)}catch{}Ci.size===1?(kS(),tl=null,da(),Qs=!0,Ri={pointerId:n.pointerId,x:n.clientX,y:n.clientY,time:er(),moved:!1},rt.beginDrag(),Pi.style.cursor="grabbing"):Ci.size===2&&(Ri=null,OS())}});var Ri=null,of=0;function W0(n,e){n<1&&(of=$n(1-2*e/window.innerHeight,-1,1)),rt.zoomBy(n)}Pi.addEventListener("pointermove",n=>{if(!ti||oi)return;let e=Ci.get(n.pointerId);if(e){let i=n.clientX-e.x,s=n.clientY-e.y;if(Ci.set(n.pointerId,{x:n.clientX,y:n.clientY}),Ri&&Math.hypot(n.clientX-Ri.x,n.clientY-Ri.y)>6&&(Ri.moved=!0),Ci.size>=2){let r=Array.from(Ci.values());if(!$s)$s={distance:Math.max(1,Jd(r[0],r[1]))};else{let a=Math.max(1,Jd(r[0],r[1]));W0($s.distance/a,(r[0].y+r[1].y)/2),$s.distance=a}}else Qs&&rt.dragBy(i*1.55,s*1.32);return}if(n.pointerType==="touch")return;let t=Je.pickAt(n.clientX,n.clientY,window.innerWidth,window.innerHeight);tl=t||null,da(),Pi.style.cursor=t?"pointer":"grab"});function X0(n,e=!1){if(Ci.has(n.pointerId)){if(Ci.delete(n.pointerId),Ci.size===1){$s=null,Ri=null,Qs=!0,rt.beginDrag();return}if(Ci.size===0){let t=!!(Ri&&!Ri.moved&&!e&&er()-Ri.time<650),i=Ri?.x,s=Ri?.y,r=Ri?.pointerId;if(Ri=null,$s=null,Qs=!1,rt.endDrag(),Pi.style.cursor="grab",t&&r===n.pointerId){let a=Je.pickAt(i,s,window.innerWidth,window.innerHeight);a&&af(a)}}}}Pi.addEventListener("pointerup",n=>X0(n,!1));Pi.addEventListener("pointercancel",n=>X0(n,!0));Pi.addEventListener("pointerleave",n=>{n.pointerType==="touch"||Qs||(tl=null,da(),Pi.style.cursor="grab")});Pi.addEventListener("wheel",n=>{if(!ti||oi)return;n.preventDefault(),V0();let e=Math.exp($n(n.deltaY,-180,180)*.0019);W0(e,n.clientY)},{passive:!1});var q0=new Set(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"]),BS='input, textarea, select, [contenteditable="true"]';function zS(n){return!!n?.closest?.(BS)}function HS(n){if(!ti||oi){wi&&(rt.endDrag(),wi=!1);return}let e=(Zs.has("ArrowRight")?1:0)-(Zs.has("ArrowLeft")?1:0),t=(Zs.has("ArrowDown")?1:0)-(Zs.has("ArrowUp")?1:0);if((e||t)&&!wi&&!Qs&&Ci.size===0&&(rt.beginDrag(),wi=!0),wi){if(!e&&!t){rt.endDrag(),wi=!1;return}rt.dragBy(e*620*n,t*320*n)}}var na="",Yd=0,Go=[];window.addEventListener("keydown",n=>{if(!ti||oi||n.metaKey||n.ctrlKey||n.altKey||zS(n.target))return;if(q0.has(n.key)){n.preventDefault(),n.repeat||Zs.add(n.key),vt.hideStageNote();return}if(n.key==="+"||n.key==="="){n.preventDefault(),rt.zoomBy(.9),vt.hideStageNote();return}if(n.key==="-"||n.key==="_"){n.preventDefault(),rt.zoomBy(1.1),vt.hideStageNote();return}if(n.key==="r"||n.key==="R"){if(n.repeat)return;rt.reset(),vt.hideStageNote();return}if(n.repeat)return;let e=n.key.toLowerCase();if(!/^[a-z]$/.test(e)){na="";return}let t=er();t-Yd>4e3&&(na=""),Yd=t,na=(na+e).slice(-8),na.includes("merry")&&(na="",Yd=0,vt.hideStageNote(),_i.triggerAction("aurora"))});window.addEventListener("keyup",n=>{q0.has(n.key)&&Zs.delete(n.key)});window.addEventListener("blur",()=>{Zs.clear(),wi&&(rt.endDrag(),wi=!1)});IS?.addEventListener("click",()=>{if(!ti||oi)return;let n=er();Go=Go.filter(e=>n-e<2800),Go.push(n),Go.length>=5&&(Go=[],vt.hideStageNote(),_i.triggerAction("aurora"))});var vs=!1,qi=!1,mi=!1,gs=0,En=$o.getSensitivity(),Tn=!1,sn=0,xs="none",Vo="none",Wo=0,Bh=0,nn=null,la=null,ca=null,Yo=null,_s=0,ha=null,zh=0,Hh=!1,k0=new Map,Kd="",Zo=null,GS={Open_Palm:"open",Pointing_Up:"point",Closed_Fist:"fist",Victory:"victory",ILoveYou:"ily"};function B0(n){switch(n?.code||"unknown"){case"unsupported":return"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u6444\u50CF\u5934\u3002\u6362\u7528 Safari \u6216 Chrome \u8BD5\u8BD5\u3002";case"insecure":return"\u6444\u50CF\u5934\u9700\u8981 HTTPS \u624D\u80FD\u6253\u5F00\u3002\u8BF7\u901A\u8FC7\u6B63\u5F0F\u94FE\u63A5\u8BBF\u95EE\u3002";case"permission":return"\u6444\u50CF\u5934\u6743\u9650\u88AB\u62D2\u7EDD\u4E86\u3002\u53EF\u5728\u6D4F\u89C8\u5668\u5730\u5740\u680F\u91CD\u65B0\u5141\u8BB8\uFF0C\u518D\u8BD5\u4E00\u6B21\u3002";case"notfound":return"\u6CA1\u6709\u627E\u5230\u53EF\u7528\u7684\u6444\u50CF\u5934\u3002";case"busy":return"\u6444\u50CF\u5934\u6B63\u88AB\u522B\u7684\u5E94\u7528\u5360\u7528\u3002\u5173\u6389\u5B83\uFF0C\u518D\u8BD5\u4E00\u6B21\u3002";case"model":return"\u624B\u52BF\u8BC6\u522B\u6A21\u578B\u6CA1\u80FD\u52A0\u8F7D\u3002\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u8BD5\u4E00\u6B21\u3002";case"aborted":return"\u624B\u52BF\u5DF2\u53D6\u6D88\u3002";default:return"\u6444\u50CF\u5934\u6CA1\u6709\u51C6\u5907\u597D\u3002\u518D\u8BD5\u4E00\u6B21\u5427\u3002"}}function Zt(n){n!==Kd&&(Kd=n,F0&&(F0.textContent=n))}function Y0(){rn&&!rn.hidden&&(rn.hidden=!0)}function VS(n,e){rn&&(rn.hidden=!1,rn.style.left=`${Math.round(n)}px`,rn.style.top=`${Math.round(e)}px`)}function jd(n){rn&&rn.style.setProperty("--dwell",$n(n,0,1).toFixed(3))}function lf(){Ko&&(rt.endDrag(),Ko=!1)}function jo(){Yo=null,_s=0,ha=null,ca=null,Jo=null,Y0(),jd(0),da()}function Ks(){lf(),xs="none",Vo="none",Wo=0,Bh=0,nn=null,la=null,zh=0,Hh=!1,jo(),Zt("\u628A\u624B\u4E3E\u5230\u753B\u9762\u91CC")}function sa(n,e){switch(n){case"open":Zt(Je.dispersed?"\u270A \u63E1\u62F3\u805A\u56DE":"\u270B \u79FB\u52A8\u65CB\u8F6C \xB7 \u505C\u7A33\u6563\u5F00");break;case"pinch":Zt("\u{1F90F} \u62AC\u9AD8\u62C9\u8FD1 \xB7 \u653E\u4F4E\u63A8\u8FDC");break;case"point":Zt("\u261D \u7528\u6307\u5C16\u5BF9\u51C6\u6302\u9970");break;case"fist":Zt("\u270A \u63E1\u7D27\uFF0C\u518D\u7B49\u4E00\u5C0F\u4F1A\u513F");break;case"victory":Zt("\u270C\uFE0F \u4FDD\u6301 1.5 \u79D2\u91CD\u64AD");break;case"ily":Zt("\u{1F91F} \u6536\u5230\u4F60\u7684\u5FC3\u610F\u4E86");break;default:Zt(e?"\u628A\u624B\u52BF\u505A\u6E05\u695A\u4E00\u70B9":"\u628A\u624B\u4E3E\u5230\u753B\u9762\u91CC")}}function WS(n,e,t){if(!t)return"none";let i=[.6,.5,.4][En-1]||.5,s=e>=i&&GS[n]||null,r=s==="open"?t.openPalm&&!t.pinch:s==="point"?t.pointing:s==="fist"?t.fist:s==="victory"?t.victory:s==="ily"?t.ily:!1;return s&&r?s:t.pinch?"pinch":t.pointing?"point":t.victory?"victory":t.ily?"ily":t.fist?"fist":t.openPalm?"open":s||"none"}function Z0(){return Ci.size>0||wi}var il=[...document.querySelectorAll(".worlds button")],cf=document.querySelector(".verse");cf.querySelector("strong").textContent="\u81F4 "+an.to;cf.querySelector("p").textContent=an.msg;cf.querySelector("small").textContent=an.from?"\u2014 "+an.from:"";var Qo=mt("city"),Xo=mt("wind"),$0=["","\u957F\u57CE \xB7 \u5929\u575B","\u4E1C\u65B9\u660E\u73E0 \xB7 \u4E0A\u6D77\u4E2D\u5FC3","\u4E2D\u5C71\u9675 \xB7 \u9E21\u9E23\u5BFA","\u96F7\u5CF0\u5854 \xB7 \u4E09\u6F6D\u5370\u6708","\u5E73\u5B89\u91D1\u878D\u4E2D\u5FC3 \xB7 \u6625\u7B0B","\u7EF4\u6E2F\u7EA2\u5E06 \xB7 \u4E2D\u94F6\u5927\u53A6"];Po.forEach((n,e)=>Qo.add(new Option(e?n+" \xB7 "+$0[e]:"\u65E0\u57CE\u5E02",e)));Qo.selectedIndex=Math.max(0,Po.indexOf(js.get("city")));Je.fly=js.get("wind")!=="0";function hf(){Je.city=Qo.selectedIndex,mt("location-name").textContent=Je.city?Po[Je.city]:"\u661F\u91CE",Qo.title=$0[Je.city]||"\u65E0\u57CE\u5E02",Xo.setAttribute("aria-label",Je.fly?"\u98D8\u5E26\u73AF\u7ED5\uFF0C\u70B9\u51FB\u56FA\u5B9A":"\u98D8\u5E26\u56FA\u5B9A\uFF0C\u70B9\u51FB\u73AF\u7ED5"),Xo.textContent=Je.fly?"\u73AF\u7ED5":"\u56FA\u5B9A",Xo.title="\u98D8\u5E26 \xB7 \u70B9\u51FB\u5207\u6362\u73AF\u7ED5\u6216\u56FA\u5B9A",Xo.setAttribute("aria-pressed",String(Je.fly));let n=new URLSearchParams({sky:String(Je.theme),wind:Je.fly?"1":"0",city:Po[Je.city]});document.querySelector(".make-link").href="./maker.html?"+n}Qo.onchange=hf;mt("sky").onchange=()=>uf(mt("sky").selectedIndex);Xo.onclick=()=>{Je.fly=!Je.fly,hf()};function uf(n){mt("sky").selectedIndex=n,Je.theme=n,hf(),Je.setPalette(n),document.body.dataset.theme=n,il.slice(0,4).forEach((e,t)=>e.setAttribute("aria-pressed",String(n===t)))}il.slice(0,4).forEach((n,e)=>n.onclick=()=>uf(e));uf(["0","1","2","3"].indexOf(js.get("sky"))>0?Number(js.get("sky")):0);function Yh(n){n&&Je.progress<1&&(Je.scatter=1-Je.progress,qh=-1/0),Je.dispersed=n,il[4].textContent=n?"\u2727 \u805A\u56DE":"\u2727 \u6563\u5F00"}il[4].onclick=()=>Yh(!Je.dispersed);function J0(){!ti||oi||(Yh(!1),Je.scatter=0,qh=performance.now(),Je.progress=0,of=0,rt.reset(),vt.hideStageNote(),Ut.uiClick())}il[5].onclick=J0;var Gh,Qd;function XS(n,e,t){switch(Gh=t,Qd=!1,n){case"open":Z0()||(rt.beginDrag(),Ko=!0),nn=e.palm?{x:e.palm.x,y:e.palm.y}:null;break;case"pinch":la=e.palm?e.palm.y:null;break;case"point":ca=null,Yo=null,_s=0,ha=null;break;case"fist":zh=t,Hh=!1;break;case"victory":vt.hideStageNote(),_i.triggerAction("lights");break;case"ily":vt.hideStageNote(),_i.triggerAction("hearts");break;default:break}}function qS(n){n==="open"&&lf(),n==="point"&&jo()}function YS(){return[.95,.8,.65][En-1]||.8}function ZS(){return[1450,1200,1e3][En-1]||1200}function $S(n,e,t){if(!n){jo();return}let i={width:window.innerWidth,height:window.innerHeight},s=D0(n.indexTip,i,{mirror:!0});ca=L0(ca,s,.45);let r=ca.x,a=ca.y;if(!(r>=0&&r<=i.width&&a>=0&&a<=i.height)){jo();return}VS(r,a);let l=document.elementFromPoint(r,a),h=!!!l?.closest?.("button, a, input, textarea, select, label, nav, aside, header, dialog, .hud, .dock, .gesture-panel, .whisper, .toast, .wish-star, .sensitivity")&&l?Je.pickAt(r,a,i.width,i.height):null;if(Jo!==(h||null)&&(Jo=h||null,da()),!h){Yo=null,_s=0,ha=null,jd(0),sa("point",!0);return}h!==Yo&&(Yo=h,_s=0,ha=null);let u=YS(),d=e-(k0.get(h)||0)>700,f=ha===h,p=0;if(!f&&d&&(_s+=t,p=_s/u,_s>=u&&(k0.set(h,e),ha=h,_s=0,p=0,vt.hideStageNote(),Ut.unlock().catch(()=>{}),_i.trigger(h))),jd(p),f)Zt("\u261D \u5DF2\u7ECF\u78B0\u5230\u5B83\u4E86");else{let _=(US.get(h)||"").split("\uFF0C")[0];Zt(_?`\u261D \u505C\u4E00\u4E0B \xB7 ${_}`:"\u261D \u505C\u4E00\u4E0B\uFF0C\u5C31\u78B0\u5B83")}}function JS(n,e){if(!n||!Ko&&!Z0()&&(rt.beginDrag(),Ko=!0,nn=n.palm?{x:n.palm.x,y:n.palm.y}:null,nn))return;if(!nn||!n.palm){nn=n.palm?{x:n.palm.x,y:n.palm.y}:nn;return}let t=-(n.palm.x-nn.x),i=n.palm.y-nn.y;Math.hypot(t,i)>.012&&(Gh=e),e-Gh>1050&&Yh(!0),nn.x=n.palm.x,nn.y=n.palm.y;let s=.85+En*.075,r=$n(t*820*s,-140,140),a=$n(i*600*s,-120,120);(r||a)&&(rt.dragBy(r,a),vt.hideStageNote())}function KS(n){if(!n||!n.palm)return;if(la===null){la=n.palm.y;return}let e=n.palm.y-la;if(la=n.palm.y,Math.abs(e)<.0015)return;let t=.85+En*.075,i=$n(Math.exp(e*2.8*t),.86,1.16);rt.zoomBy(i),vt.hideStageNote()}function jS(n){zh&&(Zt("\u270A \u63E1\u7D27\uFF0C\u518D\u7B49\u4E00\u5C0F\u4F1A\u513F"),!Hh&&n-zh>=ZS()&&(Hh=!0,Yh(!1),vt.hideStageNote(),_i.triggerAction("snow")))}function K0(n){if(!n||!vs||!mi||oi)return;let e=Number.isFinite(n.now)?n.now:er(),t=null;if(Array.isArray(n.landmarks)&&n.landmarks.length>=21)try{t=I0(n.landmarks,Number.isFinite(n.aspect)?n.aspect:4/3)}catch{t=null}let i=t?WS(n.label||"None",Number(n.score)||0,t):"none";if(Tn){Y0(),i==="none"?(sn||(sn=e),e-sn>=220&&(Tn=!1,sn=0,Ks())):sn=0;return}let s=Bh?$n((e-Bh)/1e3,0,.1):0;Bh=e;let r=[1.25,1,.78][En-1]||1,a=i==="none"?170*r:i==="open"||i==="pinch"||i==="point"?75*r:110*r;if(i===xs)Vo=xs,Wo=e;else if(i===Vo){if(e-Wo>=a){let l=xs;l!=="none"&&qS(l),xs=i,Vo=i,Wo=e,i!=="none"?XS(i,t,e):sa("none",!!t)}}else Vo=i,Wo=e;let o=xs;o==="open"?(JS(t,e),sa("open",!0)):o==="pinch"?(KS(t),sa("pinch",!0)):o==="point"?$S(t,e,s):o==="fist"?t?jS(e):sa("fist",!1):(o==="victory"||o==="ily")&&(o==="victory"&&e-Gh>1450&&!Qd&&(Qd=!0,J0()),sa(o,!!t))}function QS(){wt&&(wt.hidden=!1,wt.classList.remove("is-collapsed"),Js&&(Js.setAttribute("aria-expanded","true"),Js.setAttribute("aria-label","\u6536\u8D77\u624B\u52BF\u9762\u677F")),Wh?.setAttribute("aria-expanded","true"),vs=!0)}function ew(){wt&&(wt.hidden=!0,vs=!1,Wh?.setAttribute("aria-expanded","false"))}function Zh({silent:n=!1}={}){if(!vs&&!qi&&!mi)return;gs+=1,qi=!1,mi=!1,Ks(),Tn=!1,sn=0,jo(),Zt("\u628A\u624B\u4E3E\u5230\u753B\u9762\u91CC"),Vh();let e=!!(wt&&wt.contains(document.activeElement));ew(),e&&Wh?.focus({preventScroll:!0}),wn(),n||vt.hideStageNote()}function Vh(){if(Zo)try{let n=Zo.disable();n&&typeof n.catch=="function"&&n.catch(()=>{})}catch{}}async function j0(){if(qi||mi)return;Zo||(Zo=new Ih({video:RS,overlay:AS})),vt.closeDialog(CS),QS(),gs+=1;let n=gs;qi=!0,mi=!1,Tn=!1,sn=0,Ks(),Zt("\u628A\u624B\u4E3E\u5230\u753B\u9762\u91CC"),wt&&(wt.dataset.gestureState="loading"),Zn&&(Zn.textContent="\u6B63\u5728\u51C6\u5907\u8BC6\u522B\u624B\u52BF\u2026"),wn(),vt.hideStageNote();try{if(await Zo.enable({onProgress:e=>{if(n===gs&&(wt&&(wt.dataset.gestureState="loading"),!!Zn))if(e.phase==="model"){let t=Number.isFinite(e.progress)?Math.round(e.progress*100):null;Zn.textContent=t===null?"\u6B63\u5728\u51C6\u5907\u8BC6\u522B\u624B\u52BF\u2026":`\u6B63\u5728\u51C6\u5907\u8BC6\u522B\u624B\u52BF ${t}%`}else e.phase==="camera"&&(Zn.textContent="\u6B63\u5728\u6253\u5F00\u6444\u50CF\u5934\u2026")},onFrame:e=>{n===gs&&K0(e)},onStatus:e=>{if(n===gs)if(e.type==="ready")qi=!1,mi=!0,wt&&(wt.dataset.gestureState="ready"),Zt("\u628A\u624B\u4E3E\u5230\u753B\u9762\u91CC"),wn();else if(e.type==="tracking"){if(!mi)return;wt&&(wt.dataset.gestureState="tracking"),xs==="none"&&!Tn&&Zt("\u770B\u5230\u4F60\u4E86\uFF0C\u5F20\u5F00\u624B\u638C\u6216\u6307\u4E00\u6307")}else if(e.type==="lost"){if(!mi)return;wt&&(wt.dataset.gestureState="ready"),Ks(),Tn&&(oi||(Tn=!1,sn=0)),Zt("\u6325\u6325\u624B\uFF0C\u8BA9\u6211\u770B\u5230\u4F60")}else e.type==="error"&&!oi&&(qi=!1,mi=!1,Tn=!1,sn=0,Ks(),wt&&(wt.dataset.gestureState="error"),Zn&&(Zn.textContent=B0({code:e.code})),Zt("\u6444\u50CF\u5934\u6CA1\u6709\u51C6\u5907\u597D \xB7 \u518D\u70B9\u4E00\u6B21\u9694\u7A7A\u624B\u52BF"),Vh(),wn())}}),n!==gs)return;qi=!1,mi=!0,wt&&(wt.dataset.gestureState="ready"),wn()}catch(e){if(n!==gs)return;qi=!1,mi=!1,wt&&(wt.dataset.gestureState="error");let t=B0(e);Zn&&(Zn.textContent=t),Zt("\u6444\u50CF\u5934\u6CA1\u6709\u6253\u5F00"),Vh(),wn()}}function Q0(){if(!wt||!vs)return;let n=wt.classList.toggle("is-collapsed");Js&&(Js.setAttribute("aria-expanded",String(!n)),Js.setAttribute("aria-label",n?"\u5C55\u5F00\u624B\u52BF\u9762\u677F":"\u6536\u8D77\u624B\u52BF\u9762\u677F"))}Wh?.addEventListener("click",n=>{ti&&(vs?!mi&&!qi&&wt?.dataset.gestureState==="error"?j0():Q0():vt.openCameraDialog(n.currentTarget))});FS?.addEventListener("click",()=>{ti&&j0()});NS?.addEventListener("click",()=>{Zh()});Js?.addEventListener("click",()=>{Q0()});U0.forEach(n=>{let e=Number(n.dataset.level)||2;n.setAttribute("aria-pressed",String(e===En)),n.addEventListener("click",()=>{En=$o.setSensitivity(e),U0.forEach(t=>{t.setAttribute("aria-pressed",String(Number(t.dataset.level)===En))}),Ut.unlock().then(()=>Ut.uiClick()).catch(()=>{})})});document.addEventListener("visibilitychange",()=>{document.hidden?(Zh({silent:!0}),Zd(Ut.suspend()),wi&&(rt.endDrag(),wi=!1)):(el=er(),ra=0,aa=0,oa=0,Zd(Ut.resume()),wn())});window.addEventListener("pagehide",()=>{Zh({silent:!0}),Vh()});function tw(){Jn.resize(window.innerWidth,window.innerHeight,nf())}function df(){let n=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);Je.resize(n,e),rt.resize(n,e),Jn.resize(n,e,nf())}window.addEventListener("resize",df);window.addEventListener("orientationchange",()=>{window.setTimeout(df,120)});function iw(n){!["high","medium","low"].includes(n)||n===ua||(ua=n,Je.setQuality(n),tw(),df())}function nw(n){gi=!!n,Je.setReducedMotion(gi),rt.setReducedMotion(gi),Jn.setReducedMotion(gi),vt.setReducedMotion(gi),_i?.setReducedMotion?.(gi),wn()}$d.addEventListener&&$d.addEventListener("change",n=>{nw(n.matches)});var el=er(),sw=el,ra=0,aa=0,oa=0,Uh=0;function rw(n,e){if(!ti||!ES||Xh||(Uh||(Uh=n),n-Uh<4500)||(ra||(ra=n,aa=0,oa=0),aa+=1,oa+=e,n-ra<2400))return;let t=oa/Math.max(1,aa),i=["high","medium","low"].indexOf(ua),s=i===0?.026:.036;i>=0&&i<2&&t>s?(iw(["high","medium","low"][i+1]),Uh=n,ra=n,aa=0,oa=0):(ra=n,aa=0,oa=0)}function eg(n){if(Xh)return;requestAnimationFrame(eg);let e=Math.max(0,(n-el)/1e3);el=n;let t=$n(e,.001,.05),i=(n-sw)/1e3;HS(t);let s=ps.targetY+of*Math.max(0,1-rt.zoomFactor)*5.1;rt.target.y+=(s-rt.target.y)*(gi?1:1-Math.exp(-t*7)),rt.update(t,n/1e3);let r=Je.progress=gi?1:$n((n-qh)/6e3,0,1);if(r<1){let a=(1-r)**2,o=Je.camera,l=rt.baseDistance*(1+.32*a),c=rt.theta-.85*a,h=rt.phi-.09*a;o.position.set(Math.sin(c)*l*Math.sin(h),ps.targetY+l*Math.cos(h),Math.cos(c)*l*Math.sin(h)),o.lookAt(0,ps.targetY-.45*Math.sin(r*Math.PI),0)}Je.render(t,i),Jn.update(t),Jn.render(),vt.updateHotspotPositions(Je),rw(n,e)}requestAnimationFrame(n=>{el=n,eg(n)});ef&&(window.__giftTest={data:an,scene:Je,view:rt,fx:Jn,audio:Ut,store:$o,ui:vt,director:_i,enter:rf,activatePick:af,trigger:n=>_i.trigger(n),triggerAction:n=>_i.triggerAction(n),feedGesture:n=>{vs=!0,mi=!0,qi=!1,Tn=!1,sn=0,wt&&(wt.hidden=!1),K0(n)},feedGestureStatus:n=>{n.type==="lost"&&(Ks(),Zt("\u6325\u6325\u624B\uFF0C\u8BA9\u6211\u770B\u5230\u4F60"))},setGestureSensitivity:n=>{En=$o.setSensitivity(n)},getGestureState:()=>({panelOpen:vs,active:mi,pose:xs,chip:Kd,cursorHidden:rn?.hidden??!0,dwell:rn?.style.getPropertyValue("--dwell")||"0"}),isModalOpen:()=>oi,getQuality:()=>ua,enterState:()=>({entered:ti,entering:qo})});(async()=>(await z0(),sf()))();window.addEventListener("error",n=>{n.error&&/webgl/i.test(String(n.error.message||""))&&tf("\u8FD9\u68F5\u6811\u7684\u753B\u9762\u6682\u65F6\u6CA1\u80FD\u4EAE\u8D77\u6765\u3002\u6362\u7528\u6700\u65B0\u7248\u6D4F\u89C8\u5668\u518D\u8BD5\u4E00\u6B21\u3002")});
