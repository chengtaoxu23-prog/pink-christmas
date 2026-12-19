import{a as $s,c as nn,d as Wh,e as df,f as Tn,g as el,i as js,j as ff,l as pf,m as mf,n as gf}from"./chunks/chunk-YMRPM65Z.js";function q0(n,e,t){let i=document.createElement("canvas"),s=i.getContext("2d",{willReadFrequently:!0}),r='bold 144px "Songti SC",serif';s.font=r;let a=[""];for(let d of n)s.measureText(a.at(-1)+d).width>1210&&a.push(""),a[a.length-1]+=d;i.width=Math.ceil(Math.max(...a.map(d=>s.measureText(d).width)))+36,i.height=a.length*176+16,s.font=r,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#d26694",a.forEach((d,u)=>s.fillText(d,i.width/2,96+u*176));let o=s.getImageData(0,0,i.width,i.height).data,c=[];for(let d=0;d<i.height;d+=4)for(let u=0;u<i.width;u+=4){if(o[4*(d*i.width+u)+3]<85)continue;let f=["#ffe6cd","#ffaccb","#fff6ee","#ffcfdb"][Math.floor(Math.random()*4)];c.push({x:u,y:d,color:f,a:Math.random()*Math.PI,delay:Math.random()*.35})}let l=performance.now();function h(d){let u=t?1:Math.min(1,(d-l)/1050);s.clearRect(0,0,i.width,i.height);for(let{x:f,y:g,color:_,a:p,delay:m}of c){let v=(1-Math.max(0,(u-m)/(1-m)))**3;s.fillStyle=_,s.beginPath(),s.ellipse(f+v*120*Math.cos(p*4),g+v*80*Math.sin(p*4),2.3,4.5,p+v*5,0,Math.PI*2),s.fill()}u<1&&i.isConnected&&requestAnimationFrame(h)}requestAnimationFrame(h),i.setAttribute("aria-label",n),e.append(i)}async function _f(n,e){let t=document.createElement("section");t.className="first-note";let i=document.createElement("article");t.append(i),q0(n.to,i,e);let s=document.createElement("p");s.textContent=n.msg;let r=document.createElement("small");r.textContent="\u2014 "+n.from;let a=document.createElement("button");a.textContent="\u8BA9\u82B1\u5F00\u6210\u6811  \u2727",i.append(s,r,a),document.body.append(t),a.focus({preventScroll:!0}),await new Promise(o=>{let c=setTimeout(o,Math.max(4900,1e3+n.msg.length*330));a.onclick=()=>{clearTimeout(c),o()},t.onfocusin=()=>clearTimeout(c),t.onscroll=()=>clearTimeout(c)}),e||await t.animate([{opacity:1},{opacity:0}],{duration:420}).finished,t.remove()}function xf(){if(typeof window>"u"||typeof window.fetch!="function")return;let n=window.fetch.bind(window);window.fetch=(e,t)=>{try{let i=typeof e=="string"?e:e instanceof URL?e.href:e?.url;if(i){let s=new URL(i,document.baseURI);if((s.protocol==="http:"||s.protocol==="https:")&&s.origin!==window.location.origin)return Promise.resolve(new Response(new Uint8Array(0),{status:200,headers:{"Content-Type":"application/octet-stream"}}))}}catch{}return n(e,t)}}var Y0="pinkmas.progress.v1.",Z0="pinkmas.wish.v1.",vf="pinkmas.gesture.sensitivity.v1",J0=new Set(nn.map(n=>n.id));function tl(){return{found:{},balls:Array(7).fill(!1),gifts:[!1,!1,!1]}}function Xh(n){let e=tl();if(!n||typeof n!="object")return e;if(n.found&&typeof n.found=="object")for(let t of Object.keys(n.found))J0.has(t)&&n.found[t]===!0&&(e.found[t]=!0);return Array.isArray(n.balls)&&(e.balls=e.balls.map((t,i)=>n.balls[i]===!0)),Array.isArray(n.gifts)&&(e.gifts=e.gifts.map((t,i)=>n.gifts[i]===!0)),e}function qh(n){try{return globalThis.localStorage?.getItem(n)??null}catch{return null}}function Yh(n,e){try{return globalThis.localStorage?.setItem(n,e),!0}catch{return!1}}function Zh(n){try{globalThis.localStorage?.removeItem(n)}catch{}}var il=class{constructor(e){this.recipient=pf(e),this.progressKey=Y0+this.recipient,this.wishKey=Z0+this.recipient,this.memoryProgress=this.readProgress()}readProgress(){let e=qh(this.progressKey);if(!e)return tl();try{return Xh(JSON.parse(e))}catch{return tl()}}loadProgress(){return this.memoryProgress=this.readProgress(),this.cloneProgress()}saveProgress(e){this.memoryProgress=Xh(e),Yh(this.progressKey,JSON.stringify(this.memoryProgress))}cloneProgress(){return Xh(JSON.parse(JSON.stringify(this.memoryProgress)))}countFound(e=this.memoryProgress){let t=0;for(let i of nn)e.found[i.id]&&(t+=1);return t}loadWish(){let e=qh(this.wishKey);return e?js(e,$s.msg):""}saveWish(e){let t=js(e,$s.msg);return t?Yh(this.wishKey,t):Zh(this.wishKey),t}resetRecipient(){return this.memoryProgress=tl(),Zh(this.progressKey),Zh(this.wishKey),this.cloneProgress()}getSensitivity(){let e=Number(qh(vf));return e===1||e===2||e===3?e:2}setSensitivity(e){let t=e===1||e===2||e===3?e:2;return Yh(vf,String(t)),t}};var rp=0,Lu=1,ap=2;var co=1,op=2,Or=3,ls=0,ni=1,Xt=2,On=0,Br=1,Ji=2,Du=3,Nu=4,lp=5;var Ls=100,cp=101,hp=102,up=103,dp=104,fp=200,pp=201,mp=202,gp=203,Fu=204,Uu=205,_p=206,xp=207,vp=208,yp=209,bp=210,Mp=211,Sp=212,wp=213,Tp=214,Dl=0,Nl=1,Fl=2,xr=3,Ul=4,Ol=5,Bl=6,kl=7,dc=0,Ep=1,Ap=2,fn=0,ho=1,uo=2,fo=3,Ds=4,po=5,mo=6,go=7;var Ou=300,Ns=301,kr=302,fc=303,pc=304,vr=1e3,rn=1001,zl=1002,Qt=1003,Rp=1004;var _o=1005;var ii=1006,mc=1007;var Bn=1008;var Si=1009,Bu=1010,ku=1011,zr=1012,gc=1013,Ki=1014,zi=1015,qt=1016,_c=1017,xc=1018,Fs=1020,zu=35902,Hu=35899,Gu=1021,Vu=1022,$i=1023,Dn=1026,kn=1027,vc=1028,yc=1029,cs=1030,bc=1031;var Mc=1033,xo=33776,vo=33777,yo=33778,bo=33779,Sc=35840,wc=35841,Tc=35842,Ec=35843,Ac=36196,Rc=37492,Cc=37496,Pc=37488,Ic=37489,Mo=37490,Lc=37491,Dc=37808,Nc=37809,Fc=37810,Uc=37811,Oc=37812,Bc=37813,kc=37814,zc=37815,Hc=37816,Gc=37817,Vc=37818,Wc=37819,Xc=37820,qc=37821,Yc=36492,Zc=36494,Jc=36495,Kc=36283,$c=36284,So=36285,jc=36286;var Ea=2300,Hl=2301,Il=2302,vu=2303,yu=2400,bu=2401,Mu=2402;var Cp=3200;var wo=0,Pp=1,zn="",ti="srgb",Aa="srgb-linear",Ra="linear",ft="srgb";var Ll=7680;var Ip=519,Lp=512,Dp=513,Np=514,Wu=515,Fp=516,Up=517,Xu=518,qu=519,Yu=35044;var Zu="300 es",Oi=2e3,yr=2001;function K0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Op(){let n=Ca("canvas");return n.style.display="block",n}var yf={},br=null;function Pa(...n){let e="THREE."+n.shift();br?br("log",e,...n):console.log(e,...n)}function Bp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=Bp(n);let e="THREE."+n.shift();if(br)br("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Xe(...n){n=Bp(n);let e="THREE."+n.shift();if(br)br("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ws(...n){let e=n.join(" ");e in yf||(yf[e]=!0,We(...n))}function kp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var zp={[Dl]:Dl,[Fl]:Bl,[Ul]:Ul,[xr]:Ol,[Nl]:Nl,[Bl]:Fl,[kl]:kl,[Ol]:xr},on=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bf=1234567,Ma=Math.PI/180,Mr=180/Math.PI;function Hn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(li[n&255]+li[n>>8&255]+li[n>>16&255]+li[n>>24&255]+"-"+li[e&255]+li[e>>8&255]+"-"+li[e>>16&15|64]+li[e>>24&255]+"-"+li[t&63|128]+li[t>>8&255]+"-"+li[t>>16&255]+li[t>>24&255]+li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function Ju(n,e){return(n%e+e)%e}function j0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Q0(n,e,t){return n!==e?(t-n)/(e-n):0}function Sa(n,e,t){return(1-t)*n+t*e}function eg(n,e,t,i){return Sa(n,e,1-Math.exp(-t*i))}function tg(n,e=1){return e-Math.abs(Ju(n,e*2)-e)}function ig(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ng(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function sg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function rg(n,e){return n+Math.random()*(e-n)}function ag(n){return n*(.5-Math.random())}function og(n){n!==void 0&&(bf=n);let e=bf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lg(n){return n*Ma}function cg(n){return n*Mr}function hg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function ug(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ku(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function dg(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*d,c*u,o*l);break;case"YZY":n.set(c*u,o*h,c*d,o*l);break;case"ZXZ":n.set(c*d,c*u,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*h,o*l);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $u(n,e){if(e.constructor===Float32Array)return n;let t=Qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ju(n,e){if(e.constructor===Float32Array)return n;let t=Qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var pn={DEG2RAD:Ma,RAD2DEG:Mr,generateUUID:Hn,clamp:Qe,euclideanModulo:Ju,mapLinear:j0,inverseLerp:Q0,lerp:Sa,damp:eg,pingpong:tg,smoothstep:ig,smootherstep:ng,randInt:sg,randFloat:rg,randFloatSpread:ag,seededRandom:og,degToRad:lg,radToDeg:cg,isPowerOfTwo:hg,ceilPowerOfTwo:ug,floorPowerOfTwo:Ku,setQuaternionFromProperEuler:dg,normalize:ju,denormalize:$u},sd=class sd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sd.prototype.isVector2=!0;var Q=sd,ln=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||c!==u||l!==f||h!==g){let p=c*u+l*f+h*g+d*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);m=Math.sin(m*v)/b,o=Math.sin(o*v)/b,c=c*m+u*o,l=l*m+f*o,h=h*m+g*o,d=d*m+_*o}else{c=c*m+u*o,l=l*m+f*o,h=h*m+g*o,d=d*m+_*o;let v=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=v,l*=v,h*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-o*f,e[t+2]=l*g+h*f+o*u-c*d,e[t+3]=h*g-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),u=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rd=class rd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jh.copy(this).projectOnVector(e),this.sub(Jh)}reflect(e){return this.sub(Jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rd.prototype.isVector3=!0;var I=rd,Jh=new I,Mf=new ln,ad=class ad{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],v=s[1],b=s[4],y=s[7],E=s[2],T=s[5],x=s[8];return r[0]=a*_+o*v+c*E,r[3]=a*p+o*b+c*T,r[6]=a*m+o*y+c*x,r[1]=l*_+h*v+d*E,r[4]=l*p+h*b+d*T,r[7]=l*m+h*y+d*x,r[2]=u*_+f*v+g*E,r[5]=u*p+f*b+g*T,r[8]=u*m+f*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*l-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=u*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kh.makeScale(e,t)),this}rotate(e){return ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kh.makeRotation(-e)),this}translate(e,t){return ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ad.prototype.isMatrix3=!0;var Ze=ad,Kh=new Ze,Sf=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wf=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fg(){let n={enabled:!0,workingColorSpace:Aa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=Ln(s.r),s.g=Ln(s.g),s.b=Ln(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Aa]:{primaries:e,whitePoint:i,transfer:Ra,toXYZ:Sf,fromXYZ:wf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:Sf,fromXYZ:wf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),n}var nt=fg();function Ln(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Qs,Gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qs===void 0&&(Qs=Ca("canvas")),Qs.width=e.width,Qs.height=e.height;let s=Qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Qs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ca("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ln(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ln(t[i]/255)*255):t[i]=Ln(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pg=0,Sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($h(s[a].image)):r.push($h(s[a]))}else r=$h(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function $h(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var mg=0,jh=new I,vi=class n extends on{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=rn,s=rn,r=ii,a=Bn,o=$i,c=Si,l=n.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Hn(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jh).x}get height(){return this.source.getSize(jh).y}get depth(){return this.source.getSize(jh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vr:e.x=e.x-Math.floor(e.x);break;case rn:e.x=e.x<0?0:1;break;case zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vr:e.y=e.y-Math.floor(e.y);break;case rn:e.y=e.y<0?0:1;break;case zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=Ou;vi.DEFAULT_ANISOTROPY=1;var od=class od{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(f+1)/2,E=(m+1)/2,T=(h+u)/4,x=(d+_)/4,M=(g+p)/4;return b>y&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=x/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=M/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=M/r),this.set(i,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};od.prototype.isVector4=!0;var wt=od,Vl=class extends on{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends Vl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ia=class extends vi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wl=class extends vi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var uc=class uc{constructor(e,t,i,s,r,a,o,c,l,h,d,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,d,u,f,g,_,p)}set(e,t,i,s,r,a,o,c,l,h,d,u,f,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/er.setFromMatrixColumn(e,0).length(),r=1/er.setFromMatrixColumn(e,1).length(),a=1/er.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,_=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,g=l*h,_=l*d;t[0]=u+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,g=l*h,_=l*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,_=o*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+_,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gg,e,_g)}lookAt(e,t,i){let s=this.elements;return Ri.subVectors(e,t),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Kn.crossVectors(i,Ri),Kn.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Kn.crossVectors(i,Ri)),Kn.normalize(),nl.crossVectors(Ri,Kn),s[0]=Kn.x,s[4]=nl.x,s[8]=Ri.x,s[1]=Kn.y,s[5]=nl.y,s[9]=Ri.y,s[2]=Kn.z,s[6]=nl.z,s[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],v=i[3],b=i[7],y=i[11],E=i[15],T=s[0],x=s[4],M=s[8],C=s[12],A=s[1],L=s[5],D=s[9],O=s[13],P=s[2],k=s[6],V=s[10],B=s[14],ne=s[3],X=s[7],ee=s[11],ie=s[15];return r[0]=a*T+o*A+c*P+l*ne,r[4]=a*x+o*L+c*k+l*X,r[8]=a*M+o*D+c*V+l*ee,r[12]=a*C+o*O+c*B+l*ie,r[1]=h*T+d*A+u*P+f*ne,r[5]=h*x+d*L+u*k+f*X,r[9]=h*M+d*D+u*V+f*ee,r[13]=h*C+d*O+u*B+f*ie,r[2]=g*T+_*A+p*P+m*ne,r[6]=g*x+_*L+p*k+m*X,r[10]=g*M+_*D+p*V+m*ee,r[14]=g*C+_*O+p*B+m*ie,r[3]=v*T+b*A+y*P+E*ne,r[7]=v*x+b*L+y*k+E*X,r[11]=v*M+b*D+y*V+E*ee,r[15]=v*C+b*O+y*B+E*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15],v=c*f-l*u,b=o*f-l*d,y=o*u-c*d,E=a*f-l*h,T=a*u-c*h,x=a*d-o*h;return t*(_*v-p*b+m*y)-i*(g*v-p*E+m*T)+s*(g*b-_*E+m*x)-r*(g*y-_*T+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],v=t*o-i*a,b=t*c-s*a,y=t*l-r*a,E=i*c-s*o,T=i*l-r*o,x=s*l-r*c,M=h*_-d*g,C=h*p-u*g,A=h*m-f*g,L=d*p-u*_,D=d*m-f*_,O=u*m-f*p,P=v*O-b*D+y*L+E*A-T*C+x*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return e[0]=(o*O-c*D+l*L)*k,e[1]=(s*D-i*O-r*L)*k,e[2]=(_*x-p*T+m*E)*k,e[3]=(u*T-d*x-f*E)*k,e[4]=(c*A-a*O-l*C)*k,e[5]=(t*O-s*A+r*C)*k,e[6]=(p*y-g*x-m*b)*k,e[7]=(h*x-u*y+f*b)*k,e[8]=(a*D-o*A+l*M)*k,e[9]=(i*A-t*D-r*M)*k,e[10]=(g*T-_*y+m*v)*k,e[11]=(d*y-h*T-f*v)*k,e[12]=(o*C-a*L-c*M)*k,e[13]=(t*L-i*C+s*M)*k,e[14]=(_*b-g*E-p*v)*k,e[15]=(h*E-d*b+u*v)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,_=a*h,p=a*d,m=o*d,v=c*l,b=c*h,y=c*d,E=i.x,T=i.y,x=i.z;return s[0]=(1-(_+m))*E,s[1]=(f+y)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(u+m))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(g+b)*x,s[9]=(p-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),c=er.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wi.copy(this);let l=1/a,h=1/o,d=1/c;return Wi.elements[0]*=l,Wi.elements[1]*=l,Wi.elements[2]*=l,Wi.elements[4]*=h,Wi.elements[5]*=h,Wi.elements[6]*=h,Wi.elements[8]*=d,Wi.elements[9]*=d,Wi.elements[10]*=d,t.setFromRotationMatrix(Wi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Oi,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===Oi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===yr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Oi,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===Oi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===yr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};uc.prototype.isMatrix4=!0;var ht=uc,er=new I,Wi=new ht,gg=new I(0,0,0),_g=new I(1,1,1),Kn=new I,nl=new I,Ri=new I,Tf=new ht,Ef=new ln,cn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ef.setFromEuler(this),this.setFromQuaternion(Ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xg=0,Af=new I,tr=new ln,En=new ht,sl=new I,da=new I,vg=new I,yg=new ln,Rf=new I(1,0,0),Cf=new I(0,1,0),Pf=new I(0,0,1),If={type:"added"},bg={type:"removed"},ir={type:"childadded",child:null},Qh={type:"childremoved",child:null},Ut=class n extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new cn,i=new ln,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ze}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(Rf,e)}rotateY(e){return this.rotateOnAxis(Cf,e)}rotateZ(e){return this.rotateOnAxis(Pf,e)}translateOnAxis(e,t){return Af.copy(e).applyQuaternion(this.quaternion),this.position.add(Af.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rf,e)}translateY(e){return this.translateOnAxis(Cf,e)}translateZ(e){return this.translateOnAxis(Pf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?sl.copy(e):sl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(da,sl,this.up):En.lookAt(sl,da,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(En),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(If),ir.child=e,this.dispatchEvent(ir),ir.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bg),Qh.child=e,this.dispatchEvent(Qh),Qh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),En.multiply(e.parent.matrixWorld)),e.applyMatrix4(En),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(If),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,e,vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,yg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ut.DEFAULT_UP=new I(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rt=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mg={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},rl={h:0,s:0,l:0};function eu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ae=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=Ju(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=eu(a,r,e+1/3),this.g=eu(a,r,e),this.b=eu(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=ti){function i(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ti){let i=Hp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return nt.workingToColorSpace(ci.copy(this),e),Math.round(Qe(ci.r*255,0,255))*65536+Math.round(Qe(ci.g*255,0,255))*256+Math.round(Qe(ci.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(ci.copy(this),t);let i=ci.r,s=ci.g,r=ci.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(ci.copy(this),t),e.r=ci.r,e.g=ci.g,e.b=ci.b,e}getStyle(e=ti){nt.workingToColorSpace(ci.copy(this),e);let t=ci.r,i=ci.g,s=ci.b;return e!==ti?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(rl);let i=Sa($n.h,rl.h,t),s=Sa($n.s,rl.s,t),r=Sa($n.l,rl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new Ae;Ae.NAMES=Hp;var La=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ts=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xi=new I,An=new I,tu=new I,Rn=new I,nr=new I,sr=new I,Lf=new I,iu=new I,nu=new I,su=new I,ru=new wt,au=new wt,ou=new wt,In=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Xi.subVectors(e,t),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Xi.subVectors(s,t),An.subVectors(i,t),tu.subVectors(e,t);let a=Xi.dot(Xi),o=Xi.dot(An),c=Xi.dot(tu),l=An.dot(An),h=An.dot(tu),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Rn.x),c.addScaledVector(a,Rn.y),c.addScaledVector(o,Rn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return ru.setScalar(0),au.setScalar(0),ou.setScalar(0),ru.fromBufferAttribute(e,t),au.fromBufferAttribute(e,i),ou.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ru,r.x),a.addScaledVector(au,r.y),a.addScaledVector(ou,r.z),a}static isFrontFacing(e,t,i,s){return Xi.subVectors(i,t),An.subVectors(e,t),Xi.cross(An).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xi.subVectors(this.c,this.b),An.subVectors(this.a,this.b),Xi.cross(An).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;nr.subVectors(s,i),sr.subVectors(r,i),iu.subVectors(e,i);let c=nr.dot(iu),l=sr.dot(iu);if(c<=0&&l<=0)return t.copy(i);nu.subVectors(e,s);let h=nr.dot(nu),d=sr.dot(nu);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(nr,a);su.subVectors(e,r);let f=nr.dot(su),g=sr.dot(su);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(sr,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Lf.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Lf,o);let m=1/(p+_+u);return a=_*m,o=u*m,t.copy(i).addScaledVector(nr,a).addScaledVector(sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qi):qi.fromBufferAttribute(r,a),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),al.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),al.copy(i.boundingBox)),al.applyMatrix4(e.matrixWorld),this.union(al)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fa),ol.subVectors(this.max,fa),rr.subVectors(e.a,fa),ar.subVectors(e.b,fa),or.subVectors(e.c,fa),jn.subVectors(ar,rr),Qn.subVectors(or,ar),ys.subVectors(rr,or);let t=[0,-jn.z,jn.y,0,-Qn.z,Qn.y,0,-ys.z,ys.y,jn.z,0,-jn.x,Qn.z,0,-Qn.x,ys.z,0,-ys.x,-jn.y,jn.x,0,-Qn.y,Qn.x,0,-ys.y,ys.x,0];return!lu(t,rr,ar,or,ol)||(t=[1,0,0,0,1,0,0,0,1],!lu(t,rr,ar,or,ol))?!1:(ll.crossVectors(jn,Qn),t=[ll.x,ll.y,ll.z],lu(t,rr,ar,or,ol))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Cn=[new I,new I,new I,new I,new I,new I,new I,new I],qi=new I,al=new hn,rr=new I,ar=new I,or=new I,jn=new I,Qn=new I,ys=new I,fa=new I,ol=new I,ll=new I,bs=new I;function lu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){bs.fromArray(n,r);let o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),c=e.dot(bs),l=t.dot(bs),h=i.dot(bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Gt=new I,cl=new Q,Sg=0,Vt=class extends on{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yu,this.updateRanges=[],this.gpuType=zi,this.version=0,this._normalizationScale=e!==void 0?Qc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXY(t,cl.x,cl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$u(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ju(e,this.array)}};var Da=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Na=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var qe=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},wg=new hn,pa=new I,cu=new I,Nn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);let t=pa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(pa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(cu)),this.expandByPoint(pa.copy(e.center).sub(cu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tg=0,Ui=new ht,hu=new Ut,lr=new I,Ci=new hn,ma=new hn,jt=new I,mt=class n extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(K0(e)?Na:Da)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,t,i){return Ui.makeTranslation(e,t,i),this.applyMatrix4(Ui),this}scale(e,t,i){return Ui.makeScale(e,t,i),this.applyMatrix4(Ui),this}lookAt(e){return hu.lookAt(e),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ma.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(Ci.min,ma.min),Ci.expandByPoint(jt),jt.addVectors(Ci.max,ma.max),Ci.expandByPoint(jt)):(Ci.expandByPoint(ma.min),Ci.expandByPoint(ma.max))}Ci.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)jt.fromBufferAttribute(o,l),c&&(lr.fromBufferAttribute(e,l),jt.add(lr)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new I,c[C]=new I;let h=new I,d=new I,u=new I,f=new Q,g=new Q,_=new Q,p=new I,m=new I;function v(C,A,L){l[C]=l[A]=l[L]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,L),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,L),d.sub(h),u.sub(h),g.sub(f),_.sub(f);let D=1/(g.x*_.y-_.x*g.y);isFinite(D)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(D),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(D),o[C].add(p),o[A].add(p),o[L].add(p),c[C].add(m),c[A].add(m),c[L].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,A=b.length;C<A;++C){let L=b[C],D=L.start,O=L.count;for(let P=D,k=D+O;P<k;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new I,E=new I,T=new I,x=new I;function M(C){T.fromBufferAttribute(s,C),x.copy(T);let A=o[C];y.copy(A),y.sub(T.multiplyScalar(T.dot(A))).normalize(),E.crossVectors(x,A);let D=E.dot(c[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,A=i.count;C<A;++C)l[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),_=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let _=0,p=c.length;_<p;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let m=0;m<h;m++)u[g++]=l[f++]}return new Vt(u,h,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yu,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Df(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Df(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Df(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Hn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var xi=new I,Fa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Qc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix4(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyNormalMatrix(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.transformDirection(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$u(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ju(e,this.data.array)}},uu=new I,Eg=new I,Ag=new Ze,Pi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=uu.subVectors(i,t).cross(Eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ag.getNormalMatrix(e),s=this.coplanarPoint(uu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rg=0,Yi=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=Br,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fu,this.blendDst=Uu,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ll,this.stencilZFail=Ll,this.stencilZPass=Ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Pi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Q().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Er=class extends Yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cr,ga=new I,hr=new I,ur=new I,dr=new Q,_a=new Q,Gp=new ht,hl=new I,xa=new I,ul=new I,Nf=new Q,du=new Q,Ff=new Q,Ua=class extends Ut{constructor(e=new Er){if(super(),this.isSprite=!0,this.type="Sprite",cr===void 0){cr=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Xl(t,5);cr.setIndex([0,1,2,0,2,3]),cr.setAttribute("position",new Fa(i,3,0,!1)),cr.setAttribute("uv",new Fa(i,2,3,!1))}this.geometry=cr,this.material=e,this.center=new Q(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),Gp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-ur.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;dl(hl.set(-.5,-.5,0),ur,a,hr,s,r),dl(xa.set(.5,-.5,0),ur,a,hr,s,r),dl(ul.set(.5,.5,0),ur,a,hr,s,r),Nf.set(0,0),du.set(1,0),Ff.set(1,1);let o=e.ray.intersectTriangle(hl,xa,ul,!1,ga);if(o===null&&(dl(xa.set(-.5,.5,0),ur,a,hr,s,r),du.set(0,1),o=e.ray.intersectTriangle(hl,ul,xa,!1,ga),o===null))return;let c=e.ray.origin.distanceTo(ga);c<e.near||c>e.far||t.push({distance:c,point:ga.clone(),uv:In.getInterpolation(ga,hl,xa,ul,Nf,du,Ff,new Q),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function dl(n,e,t,i,s,r){dr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(_a.x=r*dr.x-s*dr.y,_a.y=s*dr.x+r*dr.y):_a.copy(dr),n.copy(e),n.x+=_a.x,n.y+=_a.y,n.applyMatrix4(Gp)}var Pn=new I,fu=new I,fl=new I,pl=new I,Ar=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){fu.copy(e).add(t).multiplyScalar(.5),fl.copy(t).sub(e).normalize(),pl.copy(this.origin).sub(fu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fl),o=pl.dot(this.direction),c=-pl.dot(fl),l=pl.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fu).addScaledVector(fl,u),f}intersectSphere(e,t){if(e.radius<0)return null;Pn.subVectors(e.center,this.origin);let i=Pn.dot(this.direction),s=Pn.dot(Pn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,p=t.z-a.z,m=i.x-a.x,v=i.y-a.y,b=i.z-a.z,y=Math.abs(c),E=Math.abs(l),T=Math.abs(h),x,M,C,A,L,D,O,P,k,V,B,ne;if(y>=E&&y>=T?(C=c,D=d,k=g,ne=m,c>=0?(x=l,M=h,A=u,L=f,O=_,P=p,V=v,B=b):(x=h,M=l,A=f,L=u,O=p,P=_,V=b,B=v)):E>=T?(C=l,D=u,k=_,ne=v,l>=0?(x=h,M=c,A=f,L=d,O=p,P=g,V=b,B=m):(x=c,M=h,A=d,L=f,O=g,P=p,V=m,B=b)):(C=h,D=f,k=p,ne=b,h>=0?(x=c,M=l,A=d,L=u,O=g,P=_,V=m,B=v):(x=l,M=c,A=u,L=d,O=_,P=g,V=v,B=m)),C===0)return null;let X=x/C,ee=M/C,ie=1/C,Re=A-X*D,Ge=L-ee*D,Y=O-X*k,ve=P-ee*k,Ce=V-X*ne,ke=B-ee*ne,ye=Ce*ve-ke*Y,ze=Re*ke-Ge*Ce,Ct=Y*Ge-ve*Re;if(s){if(ye<0||ze<0||Ct<0)return null}else if((ye<0||ze<0||Ct<0)&&(ye>0||ze>0||Ct>0))return null;let Ve=ye+ze+Ct;if(Ve===0)return null;let tt=ie*(ye*D+ze*k+Ct*ne);return(Ve>0?tt<0:tt>0)?null:this.at(tt/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends Yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Uf=new ht,Ms=new Ar,ml=new Nn,Of=new I,gl=new I,_l=new I,xl=new I,pu=new I,vl=new I,Bf=new I,yl=new I,be=class extends Ut{constructor(e=new mt,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){vl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(pu.fromBufferAttribute(d,e),a?vl.addScaledVector(pu,h):vl.addScaledVector(pu.sub(t),h))}t.add(vl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(ml.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(ml,Of)===null||Ms.origin.distanceToSquared(Of)>(e.far-e.near)**2))&&(Uf.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(Uf),!(i.boundingBox!==null&&Ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,E=b;y<E;y+=3){let T=o.getX(y),x=o.getX(y+1),M=o.getX(y+2);s=bl(this,m,e,i,l,h,d,T,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=o.getX(p),b=o.getX(p+1),y=o.getX(p+2);s=bl(this,a,e,i,l,h,d,v,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,E=b;y<E;y+=3){let T=y,x=y+1,M=y+2;s=bl(this,m,e,i,l,h,d,T,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=p,b=p+1,y=p+2;s=bl(this,a,e,i,l,h,d,v,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Cg(n,e,t,i,s,r,a,o){let c;if(e.side===ni?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===ls,o),c===null)return null;yl.copy(o),yl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(yl);return l<t.near||l>t.far?null:{distance:l,point:yl.clone(),object:n}}function bl(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,gl),n.getVertexPosition(c,_l),n.getVertexPosition(l,xl);let h=Cg(n,e,t,i,gl,_l,xl,Bf);if(h){let d=new I;In.getBarycoord(Bf,gl,_l,xl,d),s&&(h.uv=In.getInterpolatedAttribute(s,o,c,l,d,new Q)),r&&(h.uv1=In.getInterpolatedAttribute(r,o,c,l,d,new Q)),a&&(h.normal=In.getInterpolatedAttribute(a,o,c,l,d,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new I,materialIndex:0};In.getNormal(gl,_l,xl,u.normal),h.face=u,h.barycoord=d}return h}var Es=class extends vi{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Qt,h=Qt,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class extends Vt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fr=new ht,kf=new ht,Ml=[],zf=new hn,Pg=new ht,va=new be,ya=new Nn,ts=class extends be{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Pg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fr),zf.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(zf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fr),ya.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(i),e.ray.intersectsSphere(ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fr),kf.multiplyMatrices(i,fr),va.matrixWorld=kf,va.raycast(e,Ml);for(let a=0,o=Ml.length;a<o;a++){let c=Ml[a];c.instanceId=r,c.object=this,t.push(c)}Ml.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(s*this.count),s,this.count,vc,zi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ss=new Nn,Ig=new Q(.5,.5),Sl=new I,is=class{constructor(e=new Pi,t=new Pi,i=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Oi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],v=r[12],b=r[13],y=r[14],E=r[15];if(s[0].setComponents(l-a,f-h,m-g,E-v).normalize(),s[1].setComponents(l+a,f+h,m+g,E+v).normalize(),s[2].setComponents(l+o,f+d,m+_,E+b).normalize(),s[3].setComponents(l-o,f-d,m-_,E-b).normalize(),i)s[4].setComponents(c,u,p,y).normalize(),s[5].setComponents(l-c,f-u,m-p,E-y).normalize();else if(s[4].setComponents(l-c,f-u,m-p,E-y).normalize(),t===Oi)s[5].setComponents(l+c,f+u,m+p,E+y).normalize();else if(t===yr)s[5].setComponents(c,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);let t=Ig.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Sl.x=s.normal.x>0?e.max.x:e.min.x,Sl.y=s.normal.y>0?e.max.y:e.min.y,Sl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hf=new ht,ql=class n{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Hf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new is),i[s].setFromProjectionMatrix(Hf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new is),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Rr=class extends Yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gf=new ht,Su=new Ar,wl=new Nn,Tl=new I,ns=class extends Ut{constructor(e=new mt,t=new Rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,e.ray.intersectsSphere(wl)===!1)return;Gf.copy(s).invert(),Su.copy(e.ray).applyMatrix4(Gf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,_=f;g<_;g++){let p=l.getX(g);Tl.fromBufferAttribute(d,p),Vf(Tl,p,c,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,_=f;g<_;g++)Tl.fromBufferAttribute(d,g),Vf(Tl,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vf(n,e,t,i,s,r,a){let o=Su.distanceSqToPoint(n);if(o<t){let c=new I;Su.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Oa=class extends vi{constructor(e=[],t=Ns,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rs=class extends vi{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fn=class extends vi{constructor(e,t,i=Ki,s,r,a,o=Qt,c=Qt,l,h=Dn,d=1){if(h!==Dn&&h!==kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ba=class extends Fn{constructor(e,t=Ki,i=Ns,s,r,a=Qt,o=Qt,c,l=Dn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ka=class extends vi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dn=class n extends mt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(d,2));function g(_,p,m,v,b,y,E,T,x,M,C){let A=y/x,L=E/M,D=y/2,O=E/2,P=T/2,k=x+1,V=M+1,B=0,ne=0,X=new I;for(let ee=0;ee<V;ee++){let ie=ee*L-O;for(let Re=0;Re<k;Re++){let Ge=Re*A-D;X[_]=Ge*v,X[p]=ie*b,X[m]=P,l.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[m]=T>0?1:-1,h.push(X.x,X.y,X.z),d.push(Re/x),d.push(1-ee/M),B+=1}}for(let ee=0;ee<M;ee++)for(let ie=0;ie<x;ie++){let Re=u+ie+k*ee,Ge=u+ie+k*(ee+1),Y=u+(ie+1)+k*(ee+1),ve=u+(ie+1)+k*ee;c.push(Re,Ge,ve),c.push(Ge,Y,ve),ne+=6}o.addGroup(f,ne,C),f+=ne,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Zi=class n extends mt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],p=i/2,m=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new qe(d,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(f,2));function v(){let y=new I,E=new I,T=0,x=(t-e)/i;for(let M=0;M<=r;M++){let C=[],A=M/r,L=A*(t-e)+e;for(let D=0;D<=s;D++){let O=D/s,P=O*c+o,k=Math.sin(P),V=Math.cos(P);E.x=L*k,E.y=-A*i+p,E.z=L*V,d.push(E.x,E.y,E.z),y.set(k,x,V).normalize(),u.push(y.x,y.y,y.z),f.push(O,1-A),C.push(g++)}_.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let A=_[C][M],L=_[C+1][M],D=_[C+1][M+1],O=_[C][M+1];(e>0||C!==0)&&(h.push(A,L,O),T+=3),(t>0||C!==r-1)&&(h.push(L,D,O),T+=3)}l.addGroup(m,T,0),m+=T}function b(y){let E=g,T=new Q,x=new I,M=0,C=y===!0?e:t,A=y===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,p*A,0),u.push(0,A,0),f.push(.5,.5),g++;let L=g;for(let D=0;D<=s;D++){let P=D/s*c+o,k=Math.cos(P),V=Math.sin(P);x.x=C*V,x.y=p*A,x.z=C*k,d.push(x.x,x.y,x.z),u.push(0,A,0),T.x=k*.5+.5,T.y=V*.5*A+.5,f.push(T.x,T.y),g++}for(let D=0;D<s;D++){let O=E+D,P=L+D;y===!0?h.push(P,P+1,O):h.push(P+1,P,O),M+=3}l.addGroup(m,M,y===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},za=class n extends Zi{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ha=class n extends mt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new I,y=new I,E=new I;for(let T=0;T<t.length;T+=3)f(t[T+0],b),f(t[T+1],y),f(t[T+2],E),c(b,y,E,v)}function c(v,b,y,E){let T=E+1,x=[];for(let M=0;M<=T;M++){x[M]=[];let C=v.clone().lerp(y,M/T),A=b.clone().lerp(y,M/T),L=T-M;for(let D=0;D<=L;D++)D===0&&M===T?x[M][D]=C:x[M][D]=C.clone().lerp(A,D/L)}for(let M=0;M<T;M++)for(let C=0;C<2*(T-M)-1;C++){let A=Math.floor(C/2);C%2===0?(u(x[M][A+1]),u(x[M+1][A]),u(x[M][A])):(u(x[M][A+1]),u(x[M+1][A+1]),u(x[M+1][A]))}}function l(v){let b=new I;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let v=new I;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=p(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;a.push(y,1-E)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let b=a[v+0],y=a[v+2],E=a[v+4],T=Math.max(b,y,E),x=Math.min(b,y,E);T>.9&&x<.1&&(b<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,b){let y=v*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function g(){let v=new I,b=new I,y=new I,E=new I,T=new Q,x=new Q,M=new Q;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),T.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),E.copy(v).add(b).add(y).divideScalar(3);let L=p(E);_(T,A+0,v,L),_(x,A+2,b,L),_(M,A+4,y,L)}}function _(v,b,y,E){E<0&&v.x===1&&(a[b]=v.x-1),y.x===0&&y.z===0&&(a[b]=E/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Q:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,s=[],r=[],a=[],o=new I,c=new ht;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Qe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Qe(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends Ii{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Q){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yl=class extends Cr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qu(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Wf=new I,Xf=new I,mu=new Qu,gu=new Qu,_u=new Qu,Cs=class extends Ii{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Xf.subVectors(s[0],s[1]).add(s[0]),l=Xf);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Wf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),mu.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,_,p),gu.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,_,p),_u.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(mu.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),gu.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),_u.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(mu.calc(c),gu.calc(c),_u.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function Lg(n,e){let t=1-n;return t*t*e}function Dg(n,e){return 2*(1-n)*n*e}function Ng(n,e){return n*n*e}function wa(n,e,t,i){return Lg(n,e)+Dg(n,t)+Ng(n,i)}function Fg(n,e){let t=1-n;return t*t*t*e}function Ug(n,e){let t=1-n;return 3*t*t*n*e}function Og(n,e){return 3*(1-n)*n*n*e}function Bg(n,e){return n*n*n*e}function Ta(n,e,t,i,s){return Fg(n,e)+Ug(n,t)+Og(n,i)+Bg(n,s)}var Ga=class extends Ii{constructor(e=new Q,t=new Q,i=new Q,s=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Q){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ta(e,s.x,r.x,a.x,o.x),Ta(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zl=class extends Ii{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ta(e,s.x,r.x,a.x,o.x),Ta(e,s.y,r.y,a.y,o.y),Ta(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends Ii{constructor(e=new Q,t=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends Ii{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends Ii{constructor(e=new Q,t=new Q,i=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Q){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(wa(e,s.x,r.x,a.x),wa(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Ii{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(wa(e,s.x,r.x,a.x),wa(e,s.y,r.y,a.y),wa(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Q){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(qf(o,c.x,l.x,h.x,d.x),qf(o,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Q().fromArray(s))}return this}},Kl=Object.freeze({__proto__:null,ArcCurve:Yl,CatmullRomCurve3:Cs,CubicBezierCurve:Ga,CubicBezierCurve3:Zl,EllipseCurve:Cr,LineCurve:Va,LineCurve3:Jl,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:Xa,SplineCurve:qa}),$l=class extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Kl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ya=class extends $l{constructor(e){super(),this.type="Path",this.currentPoint=new Q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Va(this.currentPoint.clone(),new Q(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Wa(this.currentPoint.clone(),new Q(e,t),new Q(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ga(this.currentPoint.clone(),new Q(e,t),new Q(i,s),new Q(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new qa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new Cr(e,t,i,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ss=class extends Ya{constructor(e){super(e),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ya().fromJSON(s))}return this}};function kg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Vp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Wg(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let h=o,d=c;for(let u=t;u<s;u+=t){let f=n[u],g=n[u+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>d&&(d=g)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return Za(r,a,t,o,c,l,0),a}function Vp(n,e,t,i,s){let r;if(s===t_(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Yf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Yf(a/i|0,n[a],n[a+1],r);return r&&Pr(r,r.next)&&(Ka(r),r=r.next),r}function Ps(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Pr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Ka(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Za(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Jg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Hg(n,i,s,r):zg(n)){e.push(c.i,n.i,l.i),Ka(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Gg(Ps(n),e),Za(n,e,t,i,s,r,2)):a===2&&Vg(n,e,t,i,s,r):Za(Ps(n),e,t,i,s,r,1);break}}}function zg(n){let e=n.prev,t=n,i=n.next;if(Nt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),f=Math.max(o,c,l),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&ba(s,o,r,c,a,l,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Nt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,c,l),g=Math.min(h,d,u),_=Math.max(o,c,l),p=Math.max(h,d,u),m=wu(f,g,e,t,i),v=wu(_,p,e,t,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=m&&y&&y.z<=v;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&ba(o,h,c,d,l,u,b.x,b.y)&&Nt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&ba(o,h,c,d,l,u,y.x,y.y)&&Nt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&ba(o,h,c,d,l,u,b.x,b.y)&&Nt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&ba(o,h,c,d,l,u,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Gg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Pr(i,s)&&Xp(i,t,t.next,s)&&Ja(i,s)&&Ja(s,i)&&(e.push(i.i,t.i,s.i),Ka(t),Ka(t.next),t=n=s),t=t.next}while(t!==n);return Ps(t)}function Vg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&jg(a,o)){let c=qp(a,o);a=Ps(a,a.next),c=Ps(c,c.next),Za(a,e,t,i,s,r,0),Za(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Wg(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=Vp(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push($g(l))}s.sort(Xg);for(let r=0;r<s.length;r++)t=qg(s[r],t);return t}function Xg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function qg(n,e){let t=Yg(n,e);if(!t)return e;let i=qp(t,n);return Ps(i,i.next),Ps(t,t.next)}function Yg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Pr(n,t))return t;do{if(Pr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Wp(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);Ja(t,n)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Zg(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Zg(n,e){return Nt(n.prev,n,e.prev)<0&&Nt(e.next,n,n.next)<0}function Jg(n,e,t,i){let s=n;do s.z===0&&(s.z=wu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Kg(s)}function Kg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function wu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function $g(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Wp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ba(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Wp(n,e,t,i,s,r,a,o)}function jg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Qg(n,e)&&(Ja(n,e)&&Ja(e,n)&&e_(n,e)&&(Nt(n.prev,n,e.prev)||Nt(n,e.prev,e))||Pr(n,e)&&Nt(n.prev,n,n.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Pr(n,e){return n.x===e.x&&n.y===e.y}function Xp(n,e,t,i){let s=Al(Nt(n,e,t)),r=Al(Nt(n,e,i)),a=Al(Nt(t,i,n)),o=Al(Nt(t,i,e));return!!(s!==r&&a!==o||s===0&&El(n,t,e)||r===0&&El(n,i,e)||a===0&&El(t,n,i)||o===0&&El(t,e,i))}function El(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Al(n){return n>0?1:n<0?-1:0}function Qg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Xp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ja(n,e){return Nt(n.prev,n,n.next)<0?Nt(n,e,n.next)>=0&&Nt(n,n.prev,e)>=0:Nt(n,e,n.prev)<0||Nt(n,n.next,e)<0}function e_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function qp(n,e){let t=Tu(n.i,n.x,n.y),i=Tu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Yf(n,e,t,i){let s=Tu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ka(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Tu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function t_(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Eu=class{static triangulate(e,t,i=2){return kg(e,t,i)}},an=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Zf(e),Jf(i,e);let a=e.length;t.forEach(Zf);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Jf(i,t[c]);let o=Eu.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Zf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Jf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var $a=class n extends mt{constructor(e=new ss([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:i_,b,y=!1,E,T,x,M;if(m){b=m.getSpacedPoints(h),y=!0,u=!1;let te=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,te),T=new I,x=new I,M=new I}u||(p=0,f=0,g=0,_=0);let C=o.extractPoints(l),A=C.shape,L=C.holes;if(!an.isClockWise(A)){A=A.reverse();for(let te=0,ue=L.length;te<ue;te++){let le=L[te];an.isClockWise(le)&&(L[te]=le.reverse())}}function O(te){let le=10000000000000001e-36,Ee=te[0];for(let xe=1;xe<=te.length;xe++){let Ke=xe%te.length,Fe=te[Ke],rt=Fe.x-Ee.x,ot=Fe.y-Ee.y,dt=rt*rt+ot*ot,U=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Ee.x),Math.abs(Ee.y)),zt=le*U*U;if(dt<=zt){te.splice(Ke,1),xe--;continue}Ee=Fe}}O(A),L.forEach(O);let P=L.length,k=A;for(let te=0;te<P;te++){let ue=L[te];A=A.concat(ue)}function V(te,ue,le){return ue||Xe("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ue,le)}let B=A.length;function ne(te,ue,le){let Ee,xe,Ke,Fe=te.x-ue.x,rt=te.y-ue.y,ot=le.x-te.x,dt=le.y-te.y,U=Fe*Fe+rt*rt,zt=Fe*dt-rt*ot;if(Math.abs(zt)>Number.EPSILON){let it=Math.sqrt(U),Mt=Math.sqrt(ot*ot+dt*dt),me=ue.x-rt/it,Ft=ue.y+Fe/it,He=le.x-dt/Mt,Ye=le.y+ot/Mt,R=((He-me)*dt-(Ye-Ft)*ot)/(Fe*dt-rt*ot);Ee=me+Fe*R-te.x,xe=Ft+rt*R-te.y;let S=Ee*Ee+xe*xe;if(S<=2)return new Q(Ee,xe);Ke=Math.sqrt(S/2)}else{let it=!1;Fe>Number.EPSILON?ot>Number.EPSILON&&(it=!0):Fe<-Number.EPSILON?ot<-Number.EPSILON&&(it=!0):Math.sign(rt)===Math.sign(dt)&&(it=!0),it?(Ee=-rt,xe=Fe,Ke=Math.sqrt(U)):(Ee=Fe,xe=rt,Ke=Math.sqrt(U/2))}return new Q(Ee/Ke,xe/Ke)}let X=[];for(let te=0,ue=k.length,le=ue-1,Ee=te+1;te<ue;te++,le++,Ee++)le===ue&&(le=0),Ee===ue&&(Ee=0),X[te]=ne(k[te],k[le],k[Ee]);let ee=[],ie,Re=X.concat();for(let te=0,ue=P;te<ue;te++){let le=L[te];ie=[];for(let Ee=0,xe=le.length,Ke=xe-1,Fe=Ee+1;Ee<xe;Ee++,Ke++,Fe++)Ke===xe&&(Ke=0),Fe===xe&&(Fe=0),ie[Ee]=ne(le[Ee],le[Ke],le[Fe]);ee.push(ie),Re=Re.concat(ie)}let Ge;if(p===0)Ge=an.triangulateShape(k,L);else{let te=[],ue=[];for(let le=0;le<p;le++){let Ee=le/p,xe=f*Math.cos(Ee*Math.PI/2),Ke=g*Math.sin(Ee*Math.PI/2)+_;for(let Fe=0,rt=k.length;Fe<rt;Fe++){let ot=V(k[Fe],X[Fe],Ke);ze(ot.x,ot.y,-xe),Ee===0&&te.push(ot)}for(let Fe=0,rt=P;Fe<rt;Fe++){let ot=L[Fe];ie=ee[Fe];let dt=[];for(let U=0,zt=ot.length;U<zt;U++){let it=V(ot[U],ie[U],Ke);ze(it.x,it.y,-xe),Ee===0&&dt.push(it)}Ee===0&&ue.push(dt)}}Ge=an.triangulateShape(te,ue)}let Y=Ge.length,ve=g+_;for(let te=0;te<B;te++){let ue=u?V(A[te],Re[te],ve):A[te];y?(x.copy(E.normals[0]).multiplyScalar(ue.x),T.copy(E.binormals[0]).multiplyScalar(ue.y),M.copy(b[0]).add(x).add(T),ze(M.x,M.y,M.z)):ze(ue.x,ue.y,0)}for(let te=1;te<=h;te++)for(let ue=0;ue<B;ue++){let le=u?V(A[ue],Re[ue],ve):A[ue];y?(x.copy(E.normals[te]).multiplyScalar(le.x),T.copy(E.binormals[te]).multiplyScalar(le.y),M.copy(b[te]).add(x).add(T),ze(M.x,M.y,M.z)):ze(le.x,le.y,d/h*te)}for(let te=p-1;te>=0;te--){let ue=te/p,le=f*Math.cos(ue*Math.PI/2),Ee=g*Math.sin(ue*Math.PI/2)+_;for(let xe=0,Ke=k.length;xe<Ke;xe++){let Fe=V(k[xe],X[xe],Ee);ze(Fe.x,Fe.y,d+le)}for(let xe=0,Ke=L.length;xe<Ke;xe++){let Fe=L[xe];ie=ee[xe];for(let rt=0,ot=Fe.length;rt<ot;rt++){let dt=V(Fe[rt],ie[rt],Ee);y?ze(dt.x,dt.y+b[h-1].y,b[h-1].x+le):ze(dt.x,dt.y,d+le)}}}Ce(),ke();function Ce(){let te=s.length/3;if(u){let ue=0,le=B*ue;for(let Ee=0;Ee<Y;Ee++){let xe=Ge[Ee];Ct(xe[2]+le,xe[1]+le,xe[0]+le)}ue=h+p*2,le=B*ue;for(let Ee=0;Ee<Y;Ee++){let xe=Ge[Ee];Ct(xe[0]+le,xe[1]+le,xe[2]+le)}}else{for(let ue=0;ue<Y;ue++){let le=Ge[ue];Ct(le[2],le[1],le[0])}for(let ue=0;ue<Y;ue++){let le=Ge[ue];Ct(le[0]+B*h,le[1]+B*h,le[2]+B*h)}}i.addGroup(te,s.length/3-te,0)}function ke(){let te=s.length/3,ue=0;ye(k,ue),ue+=k.length;for(let le=0,Ee=L.length;le<Ee;le++){let xe=L[le];ye(xe,ue),ue+=xe.length}i.addGroup(te,s.length/3-te,1)}function ye(te,ue){let le=te.length;for(;--le>=0;){let Ee=le,xe=le-1;xe<0&&(xe=te.length-1);for(let Ke=0,Fe=h+p*2;Ke<Fe;Ke++){let rt=B*Ke,ot=B*(Ke+1),dt=ue+Ee+rt,U=ue+xe+rt,zt=ue+xe+ot,it=ue+Ee+ot;Ve(dt,U,zt,it)}}}function ze(te,ue,le){c.push(te),c.push(ue),c.push(le)}function Ct(te,ue,le){tt(te),tt(ue),tt(le);let Ee=s.length/3,xe=v.generateTopUV(i,s,Ee-3,Ee-2,Ee-1);st(xe[0]),st(xe[1]),st(xe[2])}function Ve(te,ue,le,Ee){tt(te),tt(ue),tt(Ee),tt(ue),tt(le),tt(Ee);let xe=s.length/3,Ke=v.generateSideWallUV(i,s,xe-6,xe-3,xe-2,xe-1);st(Ke[0]),st(Ke[1]),st(Ke[3]),st(Ke[1]),st(Ke[2]),st(Ke[3])}function tt(te){s.push(c[te*3+0]),s.push(c[te*3+1]),s.push(c[te*3+2])}function st(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return n_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Kl[s.type]().fromJSON(s)),new n(i,e.options)}},i_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new Q(r,a),new Q(o,c),new Q(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Q(a,1-c),new Q(l,1-d),new Q(u,1-g),new Q(_,1-m)]:[new Q(o,1-c),new Q(h,1-d),new Q(f,1-g),new Q(p,1-m)]}};function n_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ja=class n extends Ha{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Qa=class n extends mt{constructor(e=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,d=new I,u=new Q,f=new I,g=new I,_=new I,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=t;v++){let b=i+v*h*s,y=Math.sin(b),E=Math.cos(b);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*y,d.y=e[T].y,d.z=e[T].x*E,a.push(d.x,d.y,d.z),u.x=v/t,u.y=T/(e.length-1),o.push(u.x,u.y);let x=c[3*T+0]*y,M=c[3*T+1],C=c[3*T+0]*E;l.push(x,M,C)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let y=b+v*e.length,E=y,T=y+e.length,x=y+e.length+1,M=y+1;r.push(E,T,M),r.push(x,M,T)}this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("uv",new qe(o,2)),this.setAttribute("normal",new qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ir=class n extends Ha{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},yi=class n extends mt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let v=m*u-a;for(let b=0;b<l;b++){let y=b*d-r;g.push(y,-v,0),_.push(0,0,1),p.push(b/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let b=v+l*m,y=v+l*(m+1),E=v+1+l*(m+1),T=v+1+l*m;f.push(b,y,T),f.push(y,E,T)}this.setIndex(f),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(_,3)),this.setAttribute("uv",new qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var eo=class n extends mt{constructor(e=new ss([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(a,2));function l(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;an.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];an.isClockWise(v)===!0&&(g[p]=v.reverse())}let _=an.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=_.length;p<m;p++){let v=_[p],b=v[0]+d,y=v[1]+d,E=v[2]+d;i.push(b,y,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return s_(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function s_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Bi=class n extends mt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new I,u=new I,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){let v=[],b=m/i,y=a+b*o,E=e*Math.cos(y),T=Math.sqrt(e*e-E*E),x=0;m===0&&a===0?x=.5/t:m===i&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let C=M/t,A=s+C*r;d.x=-T*Math.cos(A),d.y=E,d.z=T*Math.sin(A),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(C+x,1-b),v.push(l++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let b=h[m][v+1],y=h[m][v],E=h[m+1][v],T=h[m+1][v+1];(m!==0||a>0)&&f.push(b,y,T),(m!==i-1||c<Math.PI)&&f.push(y,E,T)}this.setIndex(f),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(_,3)),this.setAttribute("uv",new qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mi=class n extends mt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new I,f=new I,g=new I;for(let _=0;_<=i;_++){let p=a+_/i*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,b=(s+1)*(_-1)+p,y=(s+1)*_+p;c.push(m,v,y),c.push(v,b,y)}this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Lr=class n extends mt{constructor(e=new Xa(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,c=new I,l=new Q,h=new I,d=[],u=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new qe(d,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(f,2));function _(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),v(),m()}function p(b){h=e.getPointAt(b/t,h);let y=a.normals[b],E=a.binormals[b];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,M=Math.sin(x),C=-Math.cos(x);c.x=C*y.x+M*E.x,c.y=C*y.y+M*E.y,c.z=C*y.z+M*E.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,d.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){let E=(s+1)*(b-1)+(y-1),T=(s+1)*b+(y-1),x=(s+1)*b+y,M=(s+1)*(b-1)+y;g.push(E,T,M),g.push(T,x,M)}}function v(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)l.x=b/t,l.y=y/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Kl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Us(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Kf(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Kf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ui(n){let e={};for(let t=0;t<n.length;t++){let i=Us(n[t]);for(let s in i)e[s]=i[s]}return e}function Kf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function r_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ed(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var ji={clone:Us,merge:ui},a_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends Yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a_,this.fragmentShader=o_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=r_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[i].value=new Q().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ht().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dr=class extends gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wt=class extends Yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ki=class extends Wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var to=class extends Yi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jl=class extends Yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ql=class extends Yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Rl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var rs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ec=class extends rs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yu,endingEnd:yu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bu:r=e,o=2*t-i;break;case Mu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case bu:a=e,c=2*i-t;break;case Mu:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,p=_*g,m=-u*p+2*u*_-u*g,v=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,b=(-1-f)*p+(1.5+f)*_+.5*g,y=f*p-f*_;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+v*a[l+E]+b*a[c+E]+y*a[d+E];return r}},tc=class extends rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},ic=class extends rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nc=class extends rs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-t)/(s-t),_=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*_+a[c+p]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[l+g],p=a[c+g],m=f*u+g*2,v=d[m],b=d[m+1],y=e*u+g*2,E=h[y],T=h[y+1],x=c_(i,t,v,E,s);r[g]=Yp(x,_,b,T,p)}return r}};function Yp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function l_(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function c_(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Yp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=l_(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Li=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pr(t,this.TimeBufferType),this.values=pr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:pr(e.times,Array),values:pr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Rl(e.settings)&&(i.settings={inTangents:pr(e.settings.inTangents,Array),outTangents:pr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ea:t=this.InterpolantFactoryMethodDiscrete;break;case Hl:t=this.InterpolantFactoryMethodLinear;break;case Il:t=this.InterpolantFactoryMethodSmooth;break;case vu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return We("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return vu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Rl(this.settings)&&($f(this.settings.inTangents,e),$f(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Rl(this.settings)&&(jf(this.settings.inTangents,e),jf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Xe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&$0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Il,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[u+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $f(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function jf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Hl;var as=class extends Li{constructor(e,t,i){super(e,t,i)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Ea;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}};sc.prototype.ValueTypeName="color";var rc=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}};rc.prototype.ValueTypeName="number";var ac=class extends rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)ln.slerpFlat(r,0,a,l-o,a,l,c);return r}},io=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Li{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Ea;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}};oc.prototype.ValueTypeName="vector";var lc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zp=new lc,cc=class{constructor(e){this.manager=e!==void 0?e:Zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=class extends Ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},no=class extends Nr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xu=new ht,Qf=new I,ep=new I,so=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qf),ep.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ep),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(xu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===yr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cl=new I,Pl=new ln,sn=new I,ro=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cl,Pl,sn),sn.x===1&&sn.y===1&&sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,sn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Cl,Pl,sn),sn.x===1&&sn.y===1&&sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,sn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},es=new I,tp=new Q,ip=new Q,hi=class extends ro{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,tp,ip),t.subVectors(ip,tp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ma*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Au=class extends so{constructor(){super(new hi(90,1,.5,500)),this.isPointLightShadow=!0}},Un=class extends Nr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Au}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Is=class extends ro{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ru=class extends so{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fr=class extends Nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Ru}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ao=class extends mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var mr=-90,gr=1,Ur=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hi(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new hi(mr,gr,e,t);r.layers=this.layers,this.add(r);let a=new hi(mr,gr,e,t);a.layers=this.layers,this.add(a);let o=new hi(mr,gr,e,t);o.layers=this.layers,this.add(o);let c=new hi(mr,gr,e,t);c.layers=this.layers,this.add(c);let l=new hi(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===yr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},hc=class extends hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},oo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=h_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function h_(){this._document.hidden===!1&&this.reset()}var td="\\[\\]\\.:\\/",u_=new RegExp("["+td+"]","g"),id="[^"+td+"]",d_="[^"+td.replace("\\.","")+"]",f_=/((?:WC+[\/:])*)/.source.replace("WC",id),p_=/(WCOD+)?/.source.replace("WCOD",d_),m_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",id),g_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",id),__=new RegExp("^"+f_+p_+m_+g_+"$"),x_=["material","materials","bones","map"],Cu=class{constructor(e,t,i){let s=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(u_,"")}static parseTrackName(e){let t=__.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);x_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Cu;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QS=new Float32Array(1);var np=new ht,lo=class{constructor(e,t,i=0,s=1/0){this.ray=new Ar(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return np.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(np),this}intersectObject(e,t=!0,i=[]){return Pu(e,this,i,t),i.sort(sp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Pu(e[s],this,i,t);return i.sort(sp),i}};function sp(n,e){return n.distance-e.distance}function Pu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Pu(r[a],e,t,!0)}}var ld=class ld{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};ld.prototype.isMatrix2=!0;var Iu=ld;function nd(n,e,t,i){let s=v_(i);switch(t){case Gu:return n*e;case vc:return n*e/s.components*s.byteLength;case yc:return n*e/s.components*s.byteLength;case cs:return n*e*2/s.components*s.byteLength;case bc:return n*e*2/s.components*s.byteLength;case Vu:return n*e*3/s.components*s.byteLength;case $i:return n*e*4/s.components*s.byteLength;case Mc:return n*e*4/s.components*s.byteLength;case xo:case vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yo:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wc:case Ec:return Math.max(n,16)*Math.max(e,8)/4;case Sc:case Tc:return Math.max(n,8)*Math.max(e,8)/2;case Ac:case Rc:case Pc:case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cc:case Mo:case Lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case kc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Yc:case Zc:case Jc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kc:case $c:return Math.ceil(n/4)*Math.ceil(e/4)*8;case So:case jc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function v_(n){switch(n){case Si:case Bu:return{byteLength:1,components:1};case zr:case ku:case qt:return{byteLength:2,components:1};case _c:case xc:return{byteLength:2,components:4};case Ki:case gc:case zi:return{byteLength:4,components:1};case zu:case Hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function gm(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function b_(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var M_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S_=`#ifdef USE_ALPHAHASH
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
#endif`,w_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R_=`#ifdef USE_AOMAP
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
#endif`,C_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P_=`#ifdef USE_BATCHING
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
#endif`,I_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F_=`#ifdef USE_IRIDESCENCE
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
#endif`,U_=`#ifdef USE_BUMPMAP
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
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,X_=`#define PI 3.141592653589793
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
} // validated`,q_=`vec3 transformedNormal = objectNormal;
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
#endif`,Y_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$_="gl_FragColor = linearToOutputTexel( gl_FragColor );",j_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q_=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lx=`#ifdef USE_GRADIENTMAP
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
}`,cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fx=`#ifdef USE_ENVMAP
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
#endif`,px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xx=`PhysicalMaterial material;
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
#endif`,vx=`uniform sampler2D dfgLUT;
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
}`,yx=`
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ix=`#if defined( USE_POINTS_UV )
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
#endif`,Lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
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
#endif`,Bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wx=`#ifdef USE_NORMALMAP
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
#endif`,Xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$x=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,av=`float getShadowMask() {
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
}`,ov=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mv=`uniform sampler2D t2D;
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`uniform float backgroundBlurriness;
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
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
}`,Rv=`#if DEPTH_PACKING == 3200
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
}`,Cv=`#define DISTANCE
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
}`,Pv=`#define DISTANCE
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`uniform float scale;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Ov=`#define LAMBERT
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
}`,Bv=`#define LAMBERT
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
}`,kv=`#define MATCAP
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
}`,zv=`#define MATCAP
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
}`,Hv=`#define NORMAL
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
}`,Gv=`#define NORMAL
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
}`,Vv=`#define PHONG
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
}`,Wv=`#define PHONG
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
}`,Xv=`#define STANDARD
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
}`,qv=`#define STANDARD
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
}`,Yv=`#define TOON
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
}`,Zv=`#define TOON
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
}`,Jv=`uniform float size;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,jv=`uniform vec3 color;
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
}`,Qv=`uniform float rotation;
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
}`,ey=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:M_,alphahash_pars_fragment:S_,alphamap_fragment:w_,alphamap_pars_fragment:T_,alphatest_fragment:E_,alphatest_pars_fragment:A_,aomap_fragment:R_,aomap_pars_fragment:C_,batching_pars_vertex:P_,batching_vertex:I_,begin_vertex:L_,beginnormal_vertex:D_,bsdfs:N_,iridescence_fragment:F_,bumpmap_pars_fragment:U_,clipping_planes_fragment:O_,clipping_planes_pars_fragment:B_,clipping_planes_pars_vertex:k_,clipping_planes_vertex:z_,color_fragment:H_,color_pars_fragment:G_,color_pars_vertex:V_,color_vertex:W_,common:X_,defaultnormal_vertex:q_,displacementmap_pars_vertex:Y_,displacementmap_vertex:Z_,emissivemap_fragment:J_,emissivemap_pars_fragment:K_,colorspace_fragment:$_,colorspace_pars_fragment:j_,envmap_fragment:Q_,envmap_common_pars_fragment:ex,envmap_pars_fragment:tx,envmap_pars_vertex:ix,envmap_physical_pars_fragment:fx,envmap_vertex:nx,fog_vertex:sx,fog_pars_vertex:rx,fog_fragment:ax,fog_pars_fragment:ox,gradientmap_pars_fragment:lx,lightmap_pars_fragment:cx,lights_lambert_fragment:hx,lights_lambert_pars_fragment:ux,lights_pars_begin:dx,lights_toon_fragment:px,lights_toon_pars_fragment:mx,lights_phong_fragment:gx,lights_phong_pars_fragment:_x,lights_physical_fragment:xx,lights_physical_pars_fragment:vx,lights_fragment_begin:yx,lights_fragment_maps:bx,lights_fragment_end:Mx,lightprobes_pars_fragment:Sx,logdepthbuf_fragment:wx,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Ex,logdepthbuf_vertex:Ax,map_fragment:Rx,map_pars_fragment:Cx,map_particle_fragment:Px,map_particle_pars_fragment:Ix,metalnessmap_fragment:Lx,metalnessmap_pars_fragment:Dx,morphinstance_vertex:Nx,morphcolor_vertex:Fx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Ox,morphtarget_vertex:Bx,normal_fragment_begin:kx,normal_fragment_maps:zx,normal_pars_fragment:Hx,normal_pars_vertex:Gx,normal_vertex:Vx,normalmap_pars_fragment:Wx,clearcoat_normal_fragment_begin:Xx,clearcoat_normal_fragment_maps:qx,clearcoat_pars_fragment:Yx,iridescence_pars_fragment:Zx,opaque_fragment:Jx,packing:Kx,premultiplied_alpha_fragment:$x,project_vertex:jx,dithering_fragment:Qx,dithering_pars_fragment:ev,roughnessmap_fragment:tv,roughnessmap_pars_fragment:iv,shadowmap_pars_fragment:nv,shadowmap_pars_vertex:sv,shadowmap_vertex:rv,shadowmask_pars_fragment:av,skinbase_vertex:ov,skinning_pars_vertex:lv,skinning_vertex:cv,skinnormal_vertex:hv,specularmap_fragment:uv,specularmap_pars_fragment:dv,tonemapping_fragment:fv,tonemapping_pars_fragment:pv,transmission_fragment:mv,transmission_pars_fragment:gv,uv_pars_fragment:_v,uv_pars_vertex:xv,uv_vertex:vv,worldpos_vertex:yv,background_vert:bv,background_frag:Mv,backgroundCube_vert:Sv,backgroundCube_frag:wv,cube_vert:Tv,cube_frag:Ev,depth_vert:Av,depth_frag:Rv,distance_vert:Cv,distance_frag:Pv,equirect_vert:Iv,equirect_frag:Lv,linedashed_vert:Dv,linedashed_frag:Nv,meshbasic_vert:Fv,meshbasic_frag:Uv,meshlambert_vert:Ov,meshlambert_frag:Bv,meshmatcap_vert:kv,meshmatcap_frag:zv,meshnormal_vert:Hv,meshnormal_frag:Gv,meshphong_vert:Vv,meshphong_frag:Wv,meshphysical_vert:Xv,meshphysical_frag:qv,meshtoon_vert:Yv,meshtoon_frag:Zv,points_vert:Jv,points_frag:Kv,shadow_vert:$v,shadow_frag:jv,sprite_vert:Qv,sprite_frag:ey},Se={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},gn={basic:{uniforms:ui([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:ui([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:ui([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:ui([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:ui([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:ui([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:ui([Se.points,Se.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:ui([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:ui([Se.common,Se.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:ui([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:ui([Se.sprite,Se.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:ui([Se.common,Se.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:ui([Se.lights,Se.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};gn.physical={uniforms:ui([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var eh={r:0,b:0,g:0},ty=new ht,_m=new Ze;_m.set(-1,0,0,0,1,0,0,0,1);function iy(n,e,t,i,s,r){let a=new Ae(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let y=v.backgroundBlurriness>0;b=e.get(b,y)}return b}function g(v){let b=!1,y=f(v);y===null?p(a,o):y&&y.isColor&&(p(y,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,b){let y=f(b);y&&y.isCubeTexture?(l===void 0&&(l=new be(new dn(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:Us(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ty.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_m),l.material.toneMapped=nt.getTransfer(y.colorSpace)!==ft,(h!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new be(new yi(2,2),new gt({name:"BackgroundMaterial",uniforms:Us(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=nt.getTransfer(y.colorSpace)!==ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,b){v.getRGB(eh,ed(n)),t.buffers.color.setClear(eh.r,eh.g,eh.b,b,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:_,dispose:m}}function ny(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(L,D,O,P,k){let V=!1,B=d(L,P,O,D);r!==B&&(r=B,l(r.object)),V=f(L,P,O,k),V&&g(L,P,O,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(L,D,O,P),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function d(L,D,O,P){let k=P.wireframe===!0,V=i[D.id];V===void 0&&(V={},i[D.id]=V);let B=L.isInstancedMesh===!0?L.id:0,ne=V[B];ne===void 0&&(ne={},V[B]=ne);let X=ne[O.id];X===void 0&&(X={},ne[O.id]=X);let ee=X[k];return ee===void 0&&(ee=u(c()),X[k]=ee),ee}function u(L){let D=[],O=[],P=[];for(let k=0;k<t;k++)D[k]=0,O[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:P,object:L,attributes:{},index:null}}function f(L,D,O,P){let k=r.attributes,V=D.attributes,B=0,ne=O.getAttributes();for(let X in ne)if(ne[X].location>=0){let ie=k[X],Re=V[X];if(Re===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Re=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Re=L.instanceColor)),ie===void 0||ie.attribute!==Re||Re&&ie.data!==Re.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function g(L,D,O,P){let k={},V=D.attributes,B=0,ne=O.getAttributes();for(let X in ne)if(ne[X].location>=0){let ie=V[X];ie===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor));let Re={};Re.attribute=ie,ie&&ie.data&&(Re.data=ie.data),k[X]=Re,B++}r.attributes=k,r.attributesNum=B,r.index=P}function _(){let L=r.newAttributes;for(let D=0,O=L.length;D<O;D++)L[D]=0}function p(L){m(L,0)}function m(L,D){let O=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;O[L]=1,P[L]===0&&(n.enableVertexAttribArray(L),P[L]=1),k[L]!==D&&(n.vertexAttribDivisor(L,D),k[L]=D)}function v(){let L=r.newAttributes,D=r.enabledAttributes;for(let O=0,P=D.length;O<P;O++)D[O]!==L[O]&&(n.disableVertexAttribArray(O),D[O]=0)}function b(L,D,O,P,k,V,B){B===!0?n.vertexAttribIPointer(L,D,O,k,V):n.vertexAttribPointer(L,D,O,P,k,V)}function y(L,D,O,P){_();let k=P.attributes,V=O.getAttributes(),B=D.defaultAttributeValues;for(let ne in V){let X=V[ne];if(X.location>=0){let ee=k[ne];if(ee===void 0&&(ne==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),ne==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor)),ee!==void 0){let ie=ee.normalized,Re=ee.itemSize,Ge=e.get(ee);if(Ge===void 0)continue;let Y=Ge.buffer,ve=Ge.type,Ce=Ge.bytesPerElement,ke=ve===n.INT||ve===n.UNSIGNED_INT||ee.gpuType===gc;if(ee.isInterleavedBufferAttribute){let ye=ee.data,ze=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Ct=ee.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Ve=0;Ve<X.locationSize;Ve++)m(X.location+Ve,ye.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ve=0;Ve<X.locationSize;Ve++)p(X.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Ve=0;Ve<X.locationSize;Ve++)b(X.location+Ve,Re/X.locationSize,ve,ie,ze*Ce,(Ct+Re/X.locationSize*Ve)*Ce,ke)}else{if(ee.isInstancedBufferAttribute){for(let ye=0;ye<X.locationSize;ye++)m(X.location+ye,ee.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ye=0;ye<X.locationSize;ye++)p(X.location+ye);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ye=0;ye<X.locationSize;ye++)b(X.location+ye,Re/X.locationSize,ve,ie,Re*Ce,Re/X.locationSize*ye*Ce,ke)}}else if(B!==void 0){let ie=B[ne];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(X.location,ie);break;case 3:n.vertexAttrib3fv(X.location,ie);break;case 4:n.vertexAttrib4fv(X.location,ie);break;default:n.vertexAttrib1fv(X.location,ie)}}}}v()}function E(){C();for(let L in i){let D=i[L];for(let O in D){let P=D[O];for(let k in P){let V=P[k];for(let B in V)h(V[B].object),delete V[B];delete P[k]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;let D=i[L.id];for(let O in D){let P=D[O];for(let k in P){let V=P[k];for(let B in V)h(V[B].object),delete V[B];delete P[k]}}delete i[L.id]}function x(L){for(let D in i){let O=i[D];for(let P in O){let k=O[P];if(k[L.id]===void 0)continue;let V=k[L.id];for(let B in V)h(V[B].object),delete V[B];delete k[L.id]}}}function M(L){for(let D in i){let O=i[D],P=L.isInstancedMesh===!0?L.id:0,k=O[P];if(k!==void 0){for(let V in k){let B=k[V];for(let ne in B)h(B[ne].object),delete B[ne];delete k[V]}delete O[P],Object.keys(O).length===0&&delete i[D]}}}function C(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function sy(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ry(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==$i&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===qt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Si&&x!==zi&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(We("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:E,samples:T}}function ay(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Pi,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:i,b=v*4,y=m.clippingState||null;c.value=y,y=h(g,u,b,f);for(let E=0;E!==b;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let m=f+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,y=f;b!==_;++b,y+=4)a.copy(d[b]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Ao=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ni,blending:On});r.uniforms.tEquirect.value=t;let a=new be(s,r),o=t.minFilter;return t.minFilter===Bn&&(t.minFilter=ii),new Ur(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Jp=256,oy=3,ly=20,xm=256,vm=16,cy=3,hy=new I,uy=new Ae,Gr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ur(1,10,null),this._boxMesh=new be(new dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=hy}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(uy));let p=new Ur(i,s,h);return p.position.copy(o),p.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jp,Ku(e))}_fromTexture(e,t){e.mapping===Ns||e.mapping===kr?this._setSize(e.image.length===0?Jp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Kp(e,!1,!1),i=Math.log2(e)-oy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ns||e.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=jp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$p()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dy(),this._integrationMaterial=fy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-cy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(xm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=py());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Kp(n,e,t){return new Ao(n,{minFilter:Bn,generateMipmaps:e,type:qt,colorSpace:Aa,depthBuffer:t})}function Ro(n,e,t){return new gt({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:ni,blending:On,depthTest:!1,depthWrite:!1})}function dy(){return Ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xm}u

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
	`)}function fy(){return Ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vm}},`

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
	`)}function py(){return Ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ly}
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
	`)}function $p(){return Ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jp(){return Ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function my(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===fc||f===pc)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Ao(g.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===fc||f===pc,_=f===Ns||f===kr;if(g||_){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Gr(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return g&&v&&v.height>0||_&&v&&c(v)?(i===null&&(i=new Gr(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===fc?u.mapping=Ns:f===pc&&(u.mapping=kr),u}function c(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function gy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ws("WebGLRenderer: "+i+" extension not supported."),s}}}function _y(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)e.update(_[p],n.ARRAY_BUFFER)}function d(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=_!==null?_.array.length:p.array.length/3-1,b=p.count>=65535?Na:Da,y=new b(Math.ceil(v/3)*6,1),E=y.array;if(_!==null){let x=_.array;m=_.version;for(let M=0,C=0;M<v;M+=3){let A=x[M+0],L=x[M+1],D=x[M+2];E[C++]=A,E[C++]=L,E[C++]=L,E[C++]=D,E[C++]=D,E[C++]=A}}else{m=p.version;for(let x=0,M=0;x<v;x+=3){let C=x+0,A=x+1,L=x+2;E[M++]=C,E[M++]=A,E[M++]=A,E[M++]=L,E[M++]=L,E[M++]=C}}y.version=m;let T=r.get(g);T&&e.remove(T),r.set(g,y)}function u(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function xy(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function vy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function yy(n,e,t){let i=new WeakMap,s=new wt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let y=o.attributes.position.count*b,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*E*4*d),x=new Ia(T,y,E,d);x.type=zi,x.needsUpdate=!0;let M=b*4;for(let A=0;A<d;A++){let L=p[A],D=m[A],O=v[A],P=y*E*4*A;for(let k=0;k<L.count;k++){let V=k*M;f===!0&&(s.fromBufferAttribute(L,k),T[P+V+0]=s.x,T[P+V+1]=s.y,T[P+V+2]=s.z,T[P+V+3]=0),g===!0&&(s.fromBufferAttribute(D,k),T[P+V+4]=s.x,T[P+V+5]=s.y,T[P+V+6]=s.z,T[P+V+7]=0),_===!0&&(s.fromBufferAttribute(O,k),T[P+V+8]=s.x,T[P+V+9]=s.y,T[P+V+10]=s.z,T[P+V+11]=O.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Q(y,E)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function by(n,e,t,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var My={[ho]:"LINEAR_TONE_MAPPING",[uo]:"REINHARD_TONE_MAPPING",[fo]:"CINEON_TONE_MAPPING",[Ds]:"ACES_FILMIC_TONE_MAPPING",[mo]:"AGX_TONE_MAPPING",[go]:"NEUTRAL_TONE_MAPPING",[po]:"CUSTOM_TONE_MAPPING"};function Sy(n,e,t,i,s,r){let a=new Bt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new mt;h.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qe([0,2,0,0,2,0],2));let d=new Dr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new be(h,d),f=new Is(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,v=null,b=[],y=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),c!==null&&c.setSize(E,T);for(let x=0;x<b.length;x++){let M=b[x];M.setSize&&M.setSize(E,T)}},this.setEffects=function(E){b=E,y=b.length>0&&b[0].isRenderPass===!0;let T=a.width,x=a.height;b.length>0&&o===null&&(o=new Bt(T,x,{type:qt,depthBuffer:!1,stencilBuffer:!1}),c=new Bt(T,x,{type:qt,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&b.some(C=>C.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new Fn(T,x),r===!0&&(l.format=kn,l.type=Fs)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let C=0;C<b.length;C++){let A=b[C];A.setSize&&A.setSize(T,x),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(E,T){if(p||E.toneMapping===fn&&b.length===0)return!1;if(v=T,T!==null){let x=T.width,M=T.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return y===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=fn,!0},this.hasRenderPass=function(){return y},this.end=function(E,T){E.toneMapping=m,p=!0;let x=a,M=o;for(let C=0;C<b.length;C++){let A=b[C];A.enabled!==!1&&(A.render(E,M,x,T),A.needsSwap!==!1&&(x=M,M=M===o?c:o))}if(g!==E.outputColorSpace||_!==E.toneMapping){g=E.outputColorSpace,_=E.toneMapping,d.defines={},nt.getTransfer(g)===ft&&(d.defines.SRGB_TRANSFER="");let C=My[_];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(v),E.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var ym=new vi,bm=new Fn(1,1),Mm=new Ba(1),Sm=new Ia,wm=new Wl,Tm=new Oa,Qp=[],em=[],tm=new Float32Array(16),im=new Float32Array(9),nm=new Float32Array(4);function Vr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Qp[s];if(r===void 0&&(r=new Float32Array(s),Qp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function nh(n,e){let t=em[e];t===void 0&&(t=new Int32Array(e),em[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function wy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function Ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function Ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function Ry(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;nm.set(i),n.uniformMatrix2fv(this.addr,!1,nm),Zt(t,i)}}function Cy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;im.set(i),n.uniformMatrix3fv(this.addr,!1,im),Zt(t,i)}}function Py(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;tm.set(i),n.uniformMatrix4fv(this.addr,!1,tm),Zt(t,i)}}function Iy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function Dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function Ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function Fy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function By(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function sh(n){return n.version===0&&(n.compareFunction=qu,n.needsUpdate=!0),n}function ky(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=sh(bm):r=ym,t.setTexture2D(e||r,s)}function zy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||wm,s)}function Hy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=sh(Mm):r=Tm,t.setTextureCube(e||r,s)}function Gy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Sm,s)}function Vy(n){switch(n){case 5126:return wy;case 35664:return Ty;case 35665:return Ey;case 35666:return Ay;case 35674:return Ry;case 35675:return Cy;case 35676:return Py;case 5124:case 35670:return Iy;case 35667:case 35671:return Ly;case 35668:case 35672:return Dy;case 35669:case 35673:return Ny;case 5125:return Fy;case 36294:return Uy;case 36295:return Oy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Gy}}function Wy(n,e){n.uniform1fv(this.addr,e)}function Xy(n,e){let t=Vr(e,this.size,2);n.uniform2fv(this.addr,t)}function qy(n,e){let t=Vr(e,this.size,3);n.uniform3fv(this.addr,t)}function Yy(n,e){let t=Vr(e,this.size,4);n.uniform4fv(this.addr,t)}function Zy(n,e){let t=Vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Jy(n,e){let t=Vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ky(n,e){let t=Vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $y(n,e){n.uniform1iv(this.addr,e)}function jy(n,e){n.uniform2iv(this.addr,e)}function Qy(n,e){n.uniform3iv(this.addr,e)}function eb(n,e){n.uniform4iv(this.addr,e)}function tb(n,e){n.uniform1uiv(this.addr,e)}function ib(n,e){n.uniform2uiv(this.addr,e)}function nb(n,e){n.uniform3uiv(this.addr,e)}function sb(n,e){n.uniform4uiv(this.addr,e)}function rb(n,e,t){let i=this.cache,s=e.length,r=nh(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=sh(bm):a=ym;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ab(n,e,t){let i=this.cache,s=e.length,r=nh(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wm,r[a])}function ob(n,e,t){let i=this.cache,s=e.length,r=nh(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=sh(Mm):a=Tm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function lb(n,e,t){let i=this.cache,s=e.length,r=nh(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sm,r[a])}function cb(n){switch(n){case 5126:return Wy;case 35664:return Xy;case 35665:return qy;case 35666:return Yy;case 35674:return Zy;case 35675:return Jy;case 35676:return Ky;case 5124:case 35670:return $y;case 35667:case 35671:return jy;case 35668:case 35672:return Qy;case 35669:case 35673:return eb;case 5125:return tb;case 36294:return ib;case 36295:return nb;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return lb}}var ud=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vy(t.type)}},dd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cb(t.type)}},fd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},cd=/(\w+)(\])?(\[|\.)?/g;function sm(n,e){n.seq.push(e),n.map[e.id]=e}function hb(n,e,t){let i=n.name,s=i.length;for(cd.lastIndex=0;;){let r=cd.exec(i),a=cd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){sm(t,l===void 0?new ud(o,n,e):new dd(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new fd(o),sm(t,d)),t=d}}}var Hr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);hb(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function rm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ub=37297,db=0;function fb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var am=new Ze;function pb(n){nt._getMatrix(am,nt.workingColorSpace,n);let e=`mat3( ${am.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case Ra:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function om(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+fb(n.getShaderSource(e),o)}else return r}function mb(n,e){let t=pb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gb={[ho]:"Linear",[uo]:"Reinhard",[fo]:"Cineon",[Ds]:"ACESFilmic",[mo]:"AgX",[go]:"Neutral",[po]:"Custom"};function _b(n,e){let t=gb[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var th=new I;function xb(){nt.getLuminanceCoefficients(th);let n=th.x.toFixed(4),e=th.y.toFixed(4),t=th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function yb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function bb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Eo(n){return n!==""}function lm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(n){return n.replace(Mb,Sb)}function Sb(n,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pd(t)}var wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hm(n){return n.replace(wb,Tb)}function Tb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function um(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Eb={[co]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function Ab(n){return Eb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rb={[kr]:"ENVMAP_MODE_REFRACTION"};function Cb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Rb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pb={[dc]:"ENVMAP_BLENDING_MULTIPLY",[Ep]:"ENVMAP_BLENDING_MIX",[Ap]:"ENVMAP_BLENDING_ADD"};function Ib(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Pb[n.combine]||"ENVMAP_BLENDING_NONE"}function Lb(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Ab(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cb(t),d=Ib(t),u=vb(t),f=yb(r),g=s.createProgram(),_,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Eo).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Eo).join(`
`),p.length>0&&(p+=`
`)):(_=[um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),p=[um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fn?"#define TONE_MAPPING":"",t.toneMapping!==fn?et.tonemapping_pars_fragment:"",t.toneMapping!==fn?_b("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,mb("linearToOutputTexel",t.outputColorSpace),xb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Eo).join(`
`)),a=pd(a),a=lm(a,t),a=cm(a,t),o=pd(o),o=lm(o,t),o=cm(o,t),a=hm(a),o=hm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+_+a,b=m+p+o,y=rm(s,s.VERTEX_SHADER,v),E=rm(s,s.FRAGMENT_SHADER,b);s.attachShader(g,y),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(E)||"",P=L.trim(),k=D.trim(),V=O.trim(),B=!0,ne=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,E);else{let X=om(s,y,"vertex"),ee=om(s,E,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+X+`
`+ee)}else P!==""?We("WebGLProgram: Program Info Log:",P):(k===""||V==="")&&(ne=!1);ne&&(A.diagnostics={runnable:B,programLog:P,vertexShader:{log:k,prefix:_},fragmentShader:{log:V,prefix:p}})}s.deleteShader(y),s.deleteShader(E),x=new Hr(s,g),M=bb(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,ub)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=db++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var Db=0,md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gd(e),t.set(e,i)),i}},gd=class{constructor(e){this.id=Db++,this.code=e,this.usedTimes=0}};function Nb(n){return n===cs||n===Mo||n===So}function Fb(n,e,t,i,s,r){let a=new wr,o=new md,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,M,C,A,L,D){let O=A.fog,P=L.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||k,V),ne=u[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&We("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let ee=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ie=ee!==void 0?ee.length:0,Re=0;P.morphAttributes.position!==void 0&&(Re=1),P.morphAttributes.normal!==void 0&&(Re=2),P.morphAttributes.color!==void 0&&(Re=3);let Ge,Y,ve,Ce;if(ne){let Me=gn[ne];Ge=Me.vertexShader,Y=Me.fragmentShader}else{Ge=x.vertexShader,Y=x.fragmentShader;let Me=o.getVertexShaderStage(x),xt=o.getFragmentShaderStage(x);o.update(x,Me,xt),ve=Me.id,Ce=xt.id}let ke=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),ze=L.isInstancedMesh===!0,Ct=L.isBatchedMesh===!0,Ve=!!x.map,tt=!!x.matcap,st=!!B,te=st&&B.isPMREMTexture===!0,ue=!!x.aoMap,le=!!x.lightMap,Ee=!!x.bumpMap&&x.wireframe===!1,xe=!!x.normalMap,Ke=!!x.displacementMap,Fe=!!x.emissiveMap,rt=!!x.metalnessMap,ot=!!x.roughnessMap,dt=x.anisotropy>0,U=x.clearcoat>0,zt=x.diffuseRoughness>0,it=x.dispersion>0,Mt=x.retroreflectivity>0,me=x.iridescence>0,Ft=x.sheen>0,He=x.transmission>0,Ye=dt&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,S=U&&!!x.clearcoatNormalMap,H=U&&!!x.clearcoatRoughnessMap,re=zt&&!!x.diffuseRoughnessMap,j=me&&!!x.iridescenceMap,ce=me&&!!x.iridescenceThicknessMap,ge=Ft&&!!x.sheenColorMap,Z=Ft&&!!x.sheenRoughnessMap,J=!!x.specularMap,de=!!x.specularColorMap,N=!!x.specularIntensityMap,K=He&&!!x.transmissionMap,q=He&&!!x.thicknessMap,fe=!!x.gradientMap,oe=!!x.alphaMap,he=x.alphaTest>0,Oe=!!x.alphaHash,je=!!x.extensions,ae=fn;x.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Be=te?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,$e={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:Ge,fragmentShader:Y,defines:x.defines,customVertexShaderID:ve,customFragmentShaderID:Ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Ct,batchingColor:Ct&&L._colorsTexture!==null,instancing:ze,instancingColor:ze&&L.instanceColor!==null,instancingMorph:ze&&L.morphTexture!==null,outputColorSpace:ke===null?n.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ve,matcap:tt,envMap:st,envMapMode:st&&B.mapping,envMapPMREM:te,envMapMaxLod:te?Be.length-1:null,envMapSize:te?Be[0].width:null,aoMap:ue,lightMap:le,bumpMap:Ee,normalMap:xe,displacementMap:Ke,emissiveMap:Fe,normalMapObjectSpace:xe&&x.normalMapType===Pp,normalMapTangentSpace:xe&&x.normalMapType===wo,packedNormalMap:xe&&x.normalMapType===wo&&Nb(x.normalMap.format),metalnessMap:rt,roughnessMap:ot,anisotropy:dt,anisotropyMap:Ye,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:zt,diffuseRoughnessMap:re,dispersion:it,retroreflection:Mt,iridescence:me,iridescenceMap:j,iridescenceThicknessMap:ce,sheen:Ft,sheenColorMap:ge,sheenRoughnessMap:Z,specularMap:J,specularColorMap:de,specularIntensityMap:N,transmission:He,transmissionMap:K,thicknessMap:q,gradientMap:fe,opaque:x.transparent===!1&&x.blending===Br&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:he,alphaHash:Oe,combine:x.combine,mapUv:Ve&&f(x.map.channel),aoMapUv:ue&&f(x.aoMap.channel),lightMapUv:le&&f(x.lightMap.channel),bumpMapUv:Ee&&f(x.bumpMap.channel),normalMapUv:xe&&f(x.normalMap.channel),displacementMapUv:Ke&&f(x.displacementMap.channel),emissiveMapUv:Fe&&f(x.emissiveMap.channel),metalnessMapUv:rt&&f(x.metalnessMap.channel),roughnessMapUv:ot&&f(x.roughnessMap.channel),anisotropyMapUv:Ye&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:de&&f(x.specularColorMap.channel),specularIntensityMapUv:N&&f(x.specularIntensityMap.channel),transmissionMapUv:K&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:oe&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(xe||dt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Ve||oe),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ye,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Re,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ve&&x.map.isVideoTexture===!0&&nt.getTransfer(x.map.colorSpace)===ft,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&nt.getTransfer(x.emissiveMap.colorSpace)===ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Xt,flipSided:x.side===ni,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&x.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(M,x),m(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let M=u[x.type],C;if(M){let A=gn[M];C=ji.clone(A.uniforms)}else C=x.uniforms;return C}function b(x,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new Lb(n,M,x,s),l.push(C),h.set(M,C)),C}function y(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:T}}function Ub(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ob(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function dm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function fm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,p,m){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},n[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=p,v.group=m),e++,v}function c(u,f,g,_,p,m,v){v.reversedDepth===!0&&(p=-p);let b=o(u,f,g,_,p,m);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):t.push(b)}function l(u,f,g,_,p,m){let v=o(u,f,g,_,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||Ob),i.length>1&&i.sort(f||dm),s.length>1&&s.sort(f||dm)}function d(){for(let u=e,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Bb(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new fm,n.set(i,[a])):s>=r.length?(a=new fm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function kb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ae};break;case"SpotLight":t={position:new I,direction:new I,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function zb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Hb=0;function Gb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Vb(n){let e=new kb,t=zb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);let s=new I,r=new ht,a=new ht;function o(l){let h=0,d=0,u=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,v=0,b=0,y=0,E=0,T=0,x=0,M=0,C=0,A=0;l.sort(Gb);for(let D=0,O=l.length;D<O;D++){let P=l[D],k=P.color,V=P.intensity,B=P.distance,ne=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===cs?ne=P.shadow.map.texture:ne=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=k.r*V,d+=k.g*V,u+=k.b*V;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],V);A++}else if(P.isSunLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ee=P.shadow,ie=t.get(P);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[g]=ie,i.sunShadowMap[g]=ne;let Re=ee.getViewportCount();for(let Ge=0;Ge<Re;Ge++)i.sunShadowMatrix[_+Ge]=ee.getMatrix(Ge),i.sunShadowCascade[_+Ge]=ee._cascadeData[Ge];_+=Re,g++}i.sun[f]=X,f++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ee=P.shadow,ie=t.get(P);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=ne,i.directionalShadowMatrix[p]=P.shadow.matrix,E++}i.directional[p]=X,p++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(k).multiplyScalar(V),X.distance=B,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[v]=X;let ee=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,ee.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[v]=ee.matrix,P.castShadow){let ie=t.get(P);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,i.spotShadow[v]=ie,i.spotShadowMap[v]=ne,x++}v++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(k).multiplyScalar(V),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=X,b++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let ee=P.shadow,ie=t.get(P);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,ie.shadowCameraNear=ee.camera.near,ie.shadowCameraFar=ee.camera.far,i.pointShadow[m]=ie,i.pointShadowMap[m]=ne,i.pointShadowMatrix[m]=P.shadow.matrix,T++}i.point[m]=X,m++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(V),X.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[y]=X,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let L=i.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==b||L.hemiLength!==y||L.numSunShadows!==g||L.numDirectionalShadows!==E||L.numPointShadows!==T||L.numSpotShadows!==x||L.numSpotMaps!==M||L.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=b,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,L.sunLength=f,L.directionalLength=p,L.pointLength=m,L.spotLength=v,L.rectAreaLength=b,L.hemiLength=y,L.numSunShadows=g,L.numDirectionalShadows=E,L.numPointShadows=T,L.numSpotShadows=x,L.numSpotMaps=M,L.numLightProbes=A,i.version=Hb++)}function c(l,h){let d=0,u=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let v=0,b=l.length;v<b;v++){let y=l[v];if(y.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(y.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:i}}function pm(n){let e=new Vb(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Wb(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new pm(n),e.set(s,[o])):r>=a.length?(o=new pm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qb=`uniform sampler2D shadow_pass;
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
}`,Yb=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Zb=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],mm=new ht,To=new I,hd=new I;function Jb(n,e,t){let i=new is,s=new Q,r=new Q,a=new wt,o=new jl,c=new Ql,l={},h=t.maxTextureSize,d={[ls]:ni,[ni]:ls,[Xt]:Xt},u=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:Xb,fragmentShader:qb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new mt;g.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new be(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=co;let m=this.type;this.render=function(T,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===op&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=co);let C=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),D=n.state;D.setBlending(On),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=m!==this.type;O&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=T.length;P<k;P++){let V=T[P],B=V.shadow;if(B===void 0){We("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ne=B.getFrameExtents();s.multiply(ne),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,B.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||O===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Or){if(V.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Bt(s.x,s.y,{format:cs,type:qt,minFilter:ii,magFilter:ii,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Fn(s.x,s.y,zi),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=Dn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Qt,B.map.depthTexture.magFilter=Qt}else V.isPointLight?(B.map=new Ao(s.x),B.map.depthTexture=new Ba(s.x,Ki)):(B.map=new Bt(s.x,s.y),B.map.depthTexture=new Fn(s.x,s.y,Ki)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=Dn,this.type===co?(B.map.depthTexture.compareFunction=X?Xu:Wu,B.map.depthTexture.minFilter=ii,B.map.depthTexture.magFilter=ii):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Qt,B.map.depthTexture.magFilter=Qt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let ee=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,M);let ie=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let Re=0;Re<ee;Re++){let Ge=B.getCamera(Re);if(V.isPointLight){let Y=B.camera,ve=B.matrix,Ce=V.distance||Y.far;Ce!==Y.far&&(Y.far=Ce,Y.updateProjectionMatrix()),To.setFromMatrixPosition(V.matrixWorld),Y.position.copy(To),hd.copy(Y.position),hd.add(Yb[Re]),Y.up.copy(Zb[Re]),Y.lookAt(hd),Y.updateMatrixWorld(),ve.makeTranslation(-To.x,-To.y,-To.z),mm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(mm,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Re),n.clear();else{Re===0&&(n.setRenderTarget(B.map),n.clear());let Y=B.getViewport(Re);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(a)}i=B.getFrustum(Re),y(x,M,Ge,V,ie,this.type)}B.isPointLightShadow!==!0&&this.type===Or&&v(B,M),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(C,A,L)};function v(T,x){let M=e.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Bt(s.x,s.y,{format:cs,type:qt}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,M,u,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,M,f,_,null)}function b(T,x,M,C){let A=null,L=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)A=L;else if(A=M.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=A.uuid,O=x.uuid,P=l[D];P===void 0&&(P={},l[D]=P);let k=P[O];k===void 0&&(k=A.clone(),P[O]=k,x.addEventListener("dispose",E)),A=k}if(A.visible=x.visible,A.wireframe=x.wireframe,C===Or?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:d[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=n.properties.get(A);D.light=M}return A}function y(T,x,M,C,A,L){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Or)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let P=e.update(T),k=T.material;if(Array.isArray(k)){let V=P.groups;for(let B=0,ne=V.length;B<ne;B++){let X=V[B],ee=k[X.materialIndex];if(ee&&ee.visible){let ie=b(T,ee,C,L);T.onBeforeShadow(n,T,x,M,P,ie,X),n.renderBufferDirect(M,null,P,ie,T,X),T.onAfterShadow(n,T,x,M,P,ie,X)}}}else if(k.visible){let V=b(T,k,C,L);T.onBeforeShadow(n,T,x,M,P,V,null),n.renderBufferDirect(M,null,P,V,T,null),T.onAfterShadow(n,T,x,M,P,V,null)}}let O=T.children;for(let P=0,k=O.length;P<k;P++)y(O[P],x,M,C,A,L)}function E(T){T.target.removeEventListener("dispose",E);for(let M in l){let C=l[M],A=T.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Kb(n,e){function t(){let N=!1,K=new wt,q=null,fe=new wt(0,0,0,0);return{setMask:function(oe){q!==oe&&!N&&(n.colorMask(oe,oe,oe,oe),q=oe)},setLocked:function(oe){N=oe},setClear:function(oe,he,Oe,je,ae){ae===!0&&(oe*=je,he*=je,Oe*=je),K.set(oe,he,Oe,je),fe.equals(K)===!1&&(n.clearColor(oe,he,Oe,je),fe.copy(K))},reset:function(){N=!1,q=null,fe.set(-1,0,0,0)}}}function i(){let N=!1,K=!1,q=null,fe=null,oe=null;return{setReversed:function(he){if(K!==he){let Oe=e.get("EXT_clip_control");he?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),K=he;let je=oe;oe=null,this.setClear(je)}},getReversed:function(){return K},setTest:function(he){he?ye(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(he){q!==he&&!N&&(n.depthMask(he),q=he)},setFunc:function(he){if(K&&(he=zp[he]),fe!==he){switch(he){case Dl:n.depthFunc(n.NEVER);break;case Nl:n.depthFunc(n.ALWAYS);break;case Fl:n.depthFunc(n.LESS);break;case xr:n.depthFunc(n.LEQUAL);break;case Ul:n.depthFunc(n.EQUAL);break;case Ol:n.depthFunc(n.GEQUAL);break;case Bl:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=he}},setLocked:function(he){N=he},setClear:function(he){oe!==he&&(oe=he,K&&(he=1-he),n.clearDepth(he))},reset:function(){N=!1,q=null,fe=null,oe=null,K=!1}}}function s(){let N=!1,K=null,q=null,fe=null,oe=null,he=null,Oe=null,je=null,ae=null;return{setTest:function(Be){N||(Be?ye(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(Be){K!==Be&&!N&&(n.stencilMask(Be),K=Be)},setFunc:function(Be,$e,Me){(q!==Be||fe!==$e||oe!==Me)&&(n.stencilFunc(Be,$e,Me),q=Be,fe=$e,oe=Me)},setOp:function(Be,$e,Me){(he!==Be||Oe!==$e||je!==Me)&&(n.stencilOp(Be,$e,Me),he=Be,Oe=$e,je=Me)},setLocked:function(Be){N=Be},setClear:function(Be){ae!==Be&&(n.clearStencil(Be),ae=Be)},reset:function(){N=!1,K=null,q=null,fe=null,oe=null,he=null,Oe=null,je=null,ae=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,b=null,y=null,E=null,T=null,x=null,M=new Ae(0,0,0),C=0,A=!1,L=null,D=null,O=null,P=null,k=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ne=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=ne>=1):X.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=ne>=2);let ee=null,ie={},Re=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),Y=new wt().fromArray(Re),ve=new wt().fromArray(Ge);function Ce(N,K,q,fe){let oe=new Uint8Array(4),he=n.createTexture();n.bindTexture(N,he),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<q;Oe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(K+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return he}let ke={};ke[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(n.DEPTH_TEST),a.setFunc(xr),Ee(!1),xe(Lu),ye(n.CULL_FACE),ue(On);function ye(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function ze(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ct(N,K){return u[N]!==K?(n.bindFramebuffer(N,K),u[N]=K,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=K),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=K),!0):!1}function Ve(N,K){let q=g,fe=!1;if(N){q=f.get(K),q===void 0&&(q=[],f.set(K,q));let oe=N.textures;if(q.length!==oe.length||q[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Oe=oe.length;he<Oe;he++)q[he]=n.COLOR_ATTACHMENT0+he;q.length=oe.length,fe=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,fe=!0);fe&&n.drawBuffers(q)}function tt(N){return _!==N?(n.useProgram(N),_=N,!0):!1}let st={[Ls]:n.FUNC_ADD,[cp]:n.FUNC_SUBTRACT,[hp]:n.FUNC_REVERSE_SUBTRACT};st[up]=n.MIN,st[dp]=n.MAX;let te={[fp]:n.ZERO,[pp]:n.ONE,[mp]:n.SRC_COLOR,[Fu]:n.SRC_ALPHA,[bp]:n.SRC_ALPHA_SATURATE,[vp]:n.DST_COLOR,[_p]:n.DST_ALPHA,[gp]:n.ONE_MINUS_SRC_COLOR,[Uu]:n.ONE_MINUS_SRC_ALPHA,[yp]:n.ONE_MINUS_DST_COLOR,[xp]:n.ONE_MINUS_DST_ALPHA,[Mp]:n.CONSTANT_COLOR,[Sp]:n.ONE_MINUS_CONSTANT_COLOR,[wp]:n.CONSTANT_ALPHA,[Tp]:n.ONE_MINUS_CONSTANT_ALPHA};function ue(N,K,q,fe,oe,he,Oe,je,ae,Be){if(N===On){p===!0&&(ze(n.BLEND),p=!1);return}if(p===!1&&(ye(n.BLEND),p=!0),N!==lp){if(N!==m||Be!==A){if((v!==Ls||E!==Ls)&&(n.blendEquation(n.FUNC_ADD),v=Ls,E=Ls),Be)switch(N){case Br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ji:n.blendFunc(n.ONE,n.ONE);break;case Du:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xe("WebGLState: Invalid blending: ",N);break}else switch(N){case Br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Du:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",N);break}b=null,y=null,T=null,x=null,M.set(0,0,0),C=0,m=N,A=Be}return}oe=oe||K,he=he||q,Oe=Oe||fe,(K!==v||oe!==E)&&(n.blendEquationSeparate(st[K],st[oe]),v=K,E=oe),(q!==b||fe!==y||he!==T||Oe!==x)&&(n.blendFuncSeparate(te[q],te[fe],te[he],te[Oe]),b=q,y=fe,T=he,x=Oe),(je.equals(M)===!1||ae!==C)&&(n.blendColor(je.r,je.g,je.b,ae),M.copy(je),C=ae),m=N,A=!1}function le(N,K){N.side===Xt?ze(n.CULL_FACE):ye(n.CULL_FACE);let q=N.side===ni;K&&(q=!q),Ee(q),N.blending===Br&&N.transparent===!1?ue(On):ue(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let fe=N.stencilWrite;o.setTest(fe),fe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Fe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(N){L!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),L=N)}function xe(N){N!==rp?(ye(n.CULL_FACE),N!==D&&(N===Lu?n.cullFace(n.BACK):N===ap?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),D=N}function Ke(N){N!==O&&(B&&n.lineWidth(N),O=N)}function Fe(N,K,q){N?(ye(n.POLYGON_OFFSET_FILL),(P!==K||k!==q)&&(P=K,k=q,a.getReversed()&&(K=-K,q=-q),n.polygonOffset(K,q))):ze(n.POLYGON_OFFSET_FILL)}function rt(N){N?ye(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function ot(N){N===void 0&&(N=n.TEXTURE0+V-1),ee!==N&&(n.activeTexture(N),ee=N)}function dt(N,K,q){q===void 0&&(ee===null?q=n.TEXTURE0+V-1:q=ee);let fe=ie[q];fe===void 0&&(fe={type:void 0,texture:void 0},ie[q]=fe),(fe.type!==N||fe.texture!==K)&&(ee!==q&&(n.activeTexture(q),ee=q),n.bindTexture(N,K||ke[N]),fe.type=N,fe.texture=K)}function U(){let N=ie[ee];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function zt(){try{n.compressedTexImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function it(){try{n.compressedTexImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function Mt(){try{n.texSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function me(){try{n.texSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function Ft(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function Ye(){try{n.texStorage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function R(){try{n.texStorage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function S(){try{n.texImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function H(){try{n.texImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function re(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function j(N,K){d[N]!==K&&(n.pixelStorei(N,K),d[N]=K)}function ce(N){Y.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function ge(N){ve.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ve.copy(N))}function Z(N,K){let q=l.get(K);q===void 0&&(q=new WeakMap,l.set(K,q));let fe=q.get(N);fe===void 0&&(fe=n.getUniformBlockIndex(K,N.name),n.uniformBlockBinding(K,fe,fe),q.set(N,fe))}function J(N,K,q){let oe=l.get(K).get(N);c[oe]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,q),c[oe]=q)}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},ee=null,ie={},u={},c={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,b=null,y=null,E=null,T=null,x=null,M=new Ae(0,0,0),C=0,A=!1,L=null,D=null,O=null,P=null,k=null,Y.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:ze,bindFramebuffer:Ct,drawBuffers:Ve,useProgram:tt,setBlending:ue,setMaterial:le,setFlipSided:Ee,setCullFace:xe,setLineWidth:Ke,setPolygonOffset:Fe,setScissorTest:rt,activeTexture:ot,bindTexture:dt,unbindTexture:U,compressedTexImage2D:zt,compressedTexImage3D:it,texImage2D:S,texImage3D:H,pixelStorei:j,getParameter:re,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Ye,texStorage3D:R,texSubImage2D:Mt,texSubImage3D:me,compressedTexSubImage2D:Ft,compressedTexSubImage3D:He,scissor:ce,viewport:ge,reset:de}}function $b(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Q,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return p?new OffscreenCanvas(R,S):Ca("canvas")}function v(R,S,H){let re=1,j=Ye(R);if((j.width>H||j.height>H)&&(re=H/Math.max(j.width,j.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ce=Math.floor(re*j.width),ge=Math.floor(re*j.height);u===void 0&&(u=m(ce,ge));let Z=S?m(ce,ge):u;return Z.width=ce,Z.height=ge,Z.getContext("2d").drawImage(R,0,0,ce,ge),We("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ce+"x"+ge+")."),Z}else return"data"in R&&We("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function b(R){return R.generateMipmaps}function y(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,S,H,re,j,ce=!1){if(R!==null){if(n[R]!==void 0)return n[R];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge;re&&(ge=e.get("EXT_texture_norm16"),ge||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===n.RED&&(H===n.FLOAT&&(Z=n.R32F),H===n.HALF_FLOAT&&(Z=n.R16F),H===n.UNSIGNED_BYTE&&(Z=n.R8),H===n.UNSIGNED_SHORT&&ge&&(Z=ge.R16_EXT),H===n.SHORT&&ge&&(Z=ge.R16_SNORM_EXT)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.R8UI),H===n.UNSIGNED_SHORT&&(Z=n.R16UI),H===n.UNSIGNED_INT&&(Z=n.R32UI),H===n.BYTE&&(Z=n.R8I),H===n.SHORT&&(Z=n.R16I),H===n.INT&&(Z=n.R32I)),S===n.RG&&(H===n.FLOAT&&(Z=n.RG32F),H===n.HALF_FLOAT&&(Z=n.RG16F),H===n.UNSIGNED_BYTE&&(Z=n.RG8),H===n.UNSIGNED_SHORT&&ge&&(Z=ge.RG16_EXT),H===n.SHORT&&ge&&(Z=ge.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RG8UI),H===n.UNSIGNED_SHORT&&(Z=n.RG16UI),H===n.UNSIGNED_INT&&(Z=n.RG32UI),H===n.BYTE&&(Z=n.RG8I),H===n.SHORT&&(Z=n.RG16I),H===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),H===n.UNSIGNED_INT&&(Z=n.RGB32UI),H===n.BYTE&&(Z=n.RGB8I),H===n.SHORT&&(Z=n.RGB16I),H===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),H===n.UNSIGNED_INT&&(Z=n.RGBA32UI),H===n.BYTE&&(Z=n.RGBA8I),H===n.SHORT&&(Z=n.RGBA16I),H===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&(H===n.UNSIGNED_SHORT&&ge&&(Z=ge.RGB16_EXT),H===n.SHORT&&ge&&(Z=ge.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),S===n.RGBA){let J=ce?Ra:nt.getTransfer(j);H===n.FLOAT&&(Z=n.RGBA32F),H===n.HALF_FLOAT&&(Z=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Z=J===ft?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ge&&(Z=ge.RGBA16_EXT),H===n.SHORT&&ge&&(Z=ge.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(R,S){let H;return R?S===null||S===Ki||S===Fs?H=n.DEPTH24_STENCIL8:S===zi?H=n.DEPTH32F_STENCIL8:S===zr&&(H=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ki||S===Fs?H=n.DEPTH_COMPONENT24:S===zi?H=n.DEPTH_COMPONENT32F:S===zr&&(H=n.DEPTH_COMPONENT16),H}function M(R,S){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==Qt&&R.minFilter!==ii?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){let S=new WeakRef(R);i.get(R).__ref=S,g.add(S),_.register(R,S,S)}function A(R){let S=i.get(R).__ref;S!==void 0&&(g.delete(S),_.unregister(S))}function L(R){O(R.target)}function D(R){P(R.target)}function O(R){R.removeEventListener("dispose",L),A(R),V(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function P(R){R.removeEventListener("dispose",D),A(R),ne(R)}function k(){for(let R of g){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):O(S))}g.clear(),d.clear()}function V(R){let S=i.get(R);if(S.__webglInit===void 0)return;let H=R.source,re=f.get(H);if(re){let j=re[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(R),Object.keys(re).length===0&&f.delete(H)}i.remove(R)}function B(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let H=R.source,re=f.get(H);delete re[S.__cacheKey],a.memory.textures--}function ne(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&O(H),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let ce=0;ce<S.__webglFramebuffer[j].length;ce++)n.deleteFramebuffer(S.__webglFramebuffer[j][ce]);else n.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)n.deleteFramebuffer(S.__webglFramebuffer[j]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let re=R.textures;for(let j=0,ce=re.length;j<ce;j++){let ge=i.get(re[j]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(re[j])}i.remove(R)}let X=0;function ee(){X=0}function ie(){return X}function Re(R){X=R}function Ge(){let R=X;return R>=s.maxTextures&&We("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function Y(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function ve(R,S){let H=i.get(R);if(R.isVideoTexture&&Ft(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let re=R.image;if(re===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{le(H,R,S);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function Ce(R,S){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){le(H,R,S);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function ke(R,S){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){le(H,R,S);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function ye(R,S){let H=i.get(R);if(R.version>0&&H.__version!==R.version){Ee(H,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}let ze={[vr]:n.REPEAT,[rn]:n.CLAMP_TO_EDGE,[zl]:n.MIRRORED_REPEAT},Ct={[Qt]:n.NEAREST,[Rp]:n.NEAREST_MIPMAP_NEAREST,[_o]:n.NEAREST_MIPMAP_LINEAR,[ii]:n.LINEAR,[mc]:n.LINEAR_MIPMAP_NEAREST,[Bn]:n.LINEAR_MIPMAP_LINEAR},Ve={[Lp]:n.NEVER,[qu]:n.ALWAYS,[Dp]:n.LESS,[Wu]:n.LEQUAL,[Np]:n.EQUAL,[Xu]:n.GEQUAL,[Fp]:n.GREATER,[Up]:n.NOTEQUAL};function tt(R,S){if(S.type===zi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===ii||S.magFilter===mc||S.magFilter===_o||S.magFilter===Bn||S.minFilter===ii||S.minFilter===mc||S.minFilter===_o||S.minFilter===Bn)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ze[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ze[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ze[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ct[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ct[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ve[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Qt||S.minFilter!==_o&&S.minFilter!==Bn||S.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function st(R,S){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L),C(S));let re=S.source,j=f.get(re);j===void 0&&(j={},f.set(re,j));let ce=Y(S);if(ce!==R.__cacheKey){j[ce]===void 0&&(j[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[ce].usedTimes++;let ge=j[R.__cacheKey];ge!==void 0&&(j[R.__cacheKey].usedTimes--,ge.usedTimes===0&&B(S)),R.__cacheKey=ce,R.__webglTexture=j[ce].texture}return H}function te(R,S,H){return Math.floor(Math.floor(R/H)/S)}function ue(R,S,H,re){let ce=R.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,H,re,S.data);else{ce.sort((N,K)=>N.start-K.start);let ge=0;for(let N=1;N<ce.length;N++){let K=ce[ge],q=ce[N],fe=K.start+K.count,oe=te(q.start,S.width,4),he=te(K.start,S.width,4);q.start<=fe+1&&oe===he&&te(q.start+q.count-1,S.width,4)===oe?K.count=Math.max(K.count,q.start+q.count-K.start):(++ge,ce[ge]=q)}ce.length=ge+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let N=0,K=ce.length;N<K;N++){let q=ce[N],fe=Math.floor(q.start/4),oe=Math.ceil(q.count/4),he=fe%S.width,Oe=Math.floor(fe/S.width),je=oe,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(n.TEXTURE_2D,0,he,Oe,je,ae,H,re,S.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function le(R,S,H){let re=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(re=n.TEXTURE_3D);let j=st(R,S),ce=S.source;t.bindTexture(re,R.__webglTexture,n.TEXTURE0+H);let ge=i.get(ce);if(ce.version!==ge.__version||j===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ae=nt.getPrimaries(nt.workingColorSpace),Be=S.colorSpace===zn?null:nt.getPrimaries(S.colorSpace),$e=S.colorSpace===zn||ae===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let J=v(S.image,!1,s.maxTextureSize);J=He(S,J);let de=r.convert(S.format,S.colorSpace),N=r.convert(S.type),K=T(S.internalFormat,de,N,S.normalized,S.colorSpace,S.isVideoTexture);tt(re,S);let q,fe=S.mipmaps,oe=S.isVideoTexture!==!0,he=ge.__version===void 0||j===!0,Oe=ce.dataReady,je=M(S,J);if(S.isDepthTexture)K=x(S.format===kn,S.type),he&&(oe?t.texStorage2D(n.TEXTURE_2D,1,K,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,K,J.width,J.height,0,de,N,null));else if(S.isDataTexture)if(fe.length>0){oe&&he&&t.texStorage2D(n.TEXTURE_2D,je,K,fe[0].width,fe[0].height);for(let ae=0,Be=fe.length;ae<Be;ae++)q=fe[ae],oe?Oe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,q.width,q.height,de,N,q.data):t.texImage2D(n.TEXTURE_2D,ae,K,q.width,q.height,0,de,N,q.data);S.generateMipmaps=!1}else oe?(he&&t.texStorage2D(n.TEXTURE_2D,je,K,J.width,J.height),Oe&&ue(S,J,de,N)):t.texImage2D(n.TEXTURE_2D,0,K,J.width,J.height,0,de,N,J.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){oe&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,K,fe[0].width,fe[0].height,J.depth);for(let ae=0,Be=fe.length;ae<Be;ae++)if(q=fe[ae],S.format!==$i)if(de!==null)if(oe){if(Oe)if(S.layerUpdates.size>0){let $e=nd(q.width,q.height,S.format,S.type);for(let Me of S.layerUpdates){let xt=q.data.subarray(Me*$e/q.data.BYTES_PER_ELEMENT,(Me+1)*$e/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Me,q.width,q.height,1,de,xt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,q.width,q.height,J.depth,de,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,K,q.width,q.height,J.depth,0,q.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,q.width,q.height,J.depth,de,N,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,K,q.width,q.height,J.depth,0,de,N,q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{oe&&he&&t.texStorage2D(n.TEXTURE_2D,je,K,fe[0].width,fe[0].height);for(let ae=0,Be=fe.length;ae<Be;ae++)q=fe[ae],S.format!==$i?de!==null?oe?Oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,q.width,q.height,de,q.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,K,q.width,q.height,0,q.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Oe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,q.width,q.height,de,N,q.data):t.texImage2D(n.TEXTURE_2D,ae,K,q.width,q.height,0,de,N,q.data)}else if(S.isDataArrayTexture)if(oe){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,K,J.width,J.height,J.depth),Oe)if(S.layerUpdates.size>0){let ae=nd(J.width,J.height,S.format,S.type);for(let Be of S.layerUpdates){let $e=J.data.subarray(Be*ae/J.data.BYTES_PER_ELEMENT,(Be+1)*ae/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Be,J.width,J.height,1,de,N,$e)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,de,N,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,K,J.width,J.height,J.depth,0,de,N,J.data);else if(S.isData3DTexture)oe?(he&&t.texStorage3D(n.TEXTURE_3D,je,K,J.width,J.height,J.depth),Oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,de,N,J.data)):t.texImage3D(n.TEXTURE_3D,0,K,J.width,J.height,J.depth,0,de,N,J.data);else if(S.isFramebufferTexture){if(he)if(oe)t.texStorage2D(n.TEXTURE_2D,je,K,J.width,J.height);else{let ae=J.width,Be=J.height;for(let $e=0;$e<je;$e++)t.texImage2D(n.TEXTURE_2D,$e,K,ae,Be,0,de,N,null),ae>>=1,Be>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),J.parentNode!==ae){ae.appendChild(J),d.add(S),ae.onpaint=Be=>{let $e=Be.changedElements;for(let Me of d)$e.includes(Me.image)&&(Me.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let $e=n.RGBA,Me=n.RGBA,xt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$e,Me,xt,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(oe&&he){let ae=Ye(fe[0]);t.texStorage2D(n.TEXTURE_2D,je,K,ae.width,ae.height)}for(let ae=0,Be=fe.length;ae<Be;ae++)q=fe[ae],oe?Oe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,de,N,q):t.texImage2D(n.TEXTURE_2D,ae,K,de,N,q);S.generateMipmaps=!1}else if(oe){if(he){let ae=Ye(J);t.texStorage2D(n.TEXTURE_2D,je,K,ae.width,ae.height)}Oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,N,J)}else t.texImage2D(n.TEXTURE_2D,0,K,de,N,J);b(S)&&S.mipmapsAutoUpdate===!0&&y(re),ge.__version=ce.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ee(R,S,H){if(S.image.length!==6)return;let re=st(R,S),j=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);let ce=i.get(j);if(j.version!==ce.__version||re===!0){t.activeTexture(n.TEXTURE0+H);let ge=nt.getPrimaries(nt.workingColorSpace),Z=S.colorSpace===zn?null:nt.getPrimaries(S.colorSpace),J=S.colorSpace===zn||ge===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let de=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,K=[];for(let Me=0;Me<6;Me++)!de&&!N?K[Me]=v(S.image[Me],!0,s.maxCubemapSize):K[Me]=N?S.image[Me].image:S.image[Me],K[Me]=He(S,K[Me]);let q=K[0],fe=r.convert(S.format,S.colorSpace),oe=r.convert(S.type),he=T(S.internalFormat,fe,oe,S.normalized,S.colorSpace),Oe=S.isVideoTexture!==!0,je=ce.__version===void 0||re===!0,ae=j.dataReady,Be=M(S,q);tt(n.TEXTURE_CUBE_MAP,S);let $e;if(S.isDepthTexture){if(he=x(S.format===kn,S.type),je)if(Oe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,q.width,q.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,q.width,q.height,0,fe,oe,null)}else if(de){Oe&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,he,q.width,q.height);for(let Me=0;Me<6;Me++){$e=K[Me].mipmaps;for(let xt=0;xt<$e.length;xt++){let Kt=$e[xt];S.format!==$i?fe!==null?Oe?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt,0,0,Kt.width,Kt.height,fe,Kt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt,he,Kt.width,Kt.height,0,Kt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt,0,0,Kt.width,Kt.height,fe,oe,Kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt,he,Kt.width,Kt.height,0,fe,oe,Kt.data)}}}else{if($e=S.mipmaps,Oe&&je){$e.length>0&&Be++;let Me=Ye(K[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,he,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(N){Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,K[Me].width,K[Me].height,fe,oe,K[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,K[Me].width,K[Me].height,0,fe,oe,K[Me].data);for(let xt=0;xt<$e.length;xt++){let Zn=$e[xt].image[Me].image;Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt+1,0,0,Zn.width,Zn.height,fe,oe,Zn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt+1,he,Zn.width,Zn.height,0,fe,oe,Zn.data)}}else{Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,fe,oe,K[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,fe,oe,K[Me]);for(let xt=0;xt<$e.length;xt++){let Kt=$e[xt];Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt+1,0,0,fe,oe,Kt.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt+1,he,fe,oe,Kt.image[Me])}}}b(S)&&S.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ce.__version=j.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function xe(R,S,H,re,j,ce){let ge=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),J=T(H.internalFormat,ge,Z,H.normalized,H.colorSpace),de=i.get(S),N=i.get(H);if(N.__renderTarget=S,!de.__hasExternalTextures){let K=Math.max(1,S.width>>ce),q=Math.max(1,S.height>>ce);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,ce,J,K,q,S.depth,0,ge,Z,null):t.texImage2D(j,ce,J,K,q,0,ge,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),me(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,j,N.__webglTexture,0,Mt(S)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,j,N.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(R,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let re=S.depthTexture,j=re&&re.isDepthTexture?re.type:null,ce=x(S.stencilBuffer,j),ge=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(S),ce,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(S),ce,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ce,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,R)}else{let re=S.textures;for(let j=0;j<re.length;j++){let ce=re[j],ge=r.convert(ce.format,ce.colorSpace),Z=r.convert(ce.type),J=T(ce.internalFormat,ge,Z,ce.normalized,ce.colorSpace);me(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(S),J,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(S),J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(R,S,H){let re=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(S.depthTexture);j.__renderTarget=S;let ce=re?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||ce.width!==S.width||ce.height!==S.height)&&(ce.width=S.width,ce.height=S.height,S.depthTexture.needsUpdate=!0),re?ye(S.depthTexture,0):ve(S.depthTexture,0);let ge=j.__webglTexture,Z=Mt(S),J=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,de=S.depthTexture.format===kn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Dn)me(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,J,ge,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,de,J,ge,0);else if(S.depthTexture.format===kn)me(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,J,ge,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,de,J,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(R){let S=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let re=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),re){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,re.removeEventListener("dispose",j)};re.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=re}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let re=0;re<6;re++)Fe(S.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?Fe(S.__webglFramebuffer[0],R,0):Fe(S.__webglFramebuffer,R,0);else if(H){S.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[re]),S.__webglDepthbuffer[re]===void 0)S.__webglDepthbuffer[re]=n.createRenderbuffer(),Ke(S.__webglDepthbuffer[re],R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ce)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ke(S.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(R,S,H){let re=i.get(R);S!==void 0&&xe(re.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&rt(R)}function dt(R){let S=R.texture,H=i.get(R),re=i.get(S);R.addEventListener("dispose",D),C(R);let j=R.textures,ce=R.isWebGLCubeRenderTarget===!0,ge=j.length>1;if(ge||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=S.version,a.memory.textures++),ce){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let J=0;J<S.mipmaps.length;J++)H.__webglFramebuffer[Z][J]=n.createFramebuffer()}else H.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)H.__webglFramebuffer[Z]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ge)for(let Z=0,J=j.length;Z<J;Z++){let de=i.get(j[Z]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&me(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let J=j[Z];H.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let de=r.convert(J.format,J.colorSpace),N=r.convert(J.type),K=T(J.internalFormat,de,N,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),q=Mt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,K,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ke(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),tt(n.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)xe(H.__webglFramebuffer[Z][J],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else xe(H.__webglFramebuffer[Z],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);b(S)?y(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let Z=0,J=j.length;Z<J;Z++){let de=j[Z],N=i.get(de),K=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,N.__webglTexture),tt(K,de),xe(H.__webglFramebuffer,R,de,n.COLOR_ATTACHMENT0+Z,K,0),b(de)&&y(K)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,re.__webglTexture),tt(Z,S),S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)xe(H.__webglFramebuffer[J],R,S,n.COLOR_ATTACHMENT0,Z,J);else xe(H.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,Z,0);b(S)?y(Z):S.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&rt(R)}function U(R){let S=R.textures;for(let H=0,re=S.length;H<re;H++){let j=S[H];if(b(j)&&j.mipmapsAutoUpdate===!0){let ce=E(R),ge=i.get(j).__webglTexture;t.bindTexture(ce,ge),y(ce),t.unbindTexture()}}}let zt=[];function it(R){if(R.samples>0){if(me(R)===!1){let S=R.textures,H=R.width,re=R.height,j=n.COLOR_BUFFER_BIT,ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(R),Z=S.length>1;if(Z)for(let de=0;de<S.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let de=0;de<S.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let N=i.get(S[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,H,re,0,0,H,re,j,n.NEAREST),c===!0&&(zt.length=0,zt.push(n.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&zt.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let de=0;de<S.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let N=i.get(S[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Mt(R){return Math.min(s.maxSamples,R.samples)}function me(R){let S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ft(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function He(R,S){let H=R.colorSpace,re=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Aa&&H!==zn&&(nt.getTransfer(H)===ft?(re!==$i||j!==Si)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",H)),S}function Ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Ge,this.resetTextureUnits=ee,this.getTextureUnits=ie,this.setTextureUnits=Re,this.setTexture2D=ve,this.setTexture2DArray=Ce,this.setTexture3D=ke,this.setTextureCube=ye,this.rebindTextures=ot,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=me,this.dispose=k}function jb(n,e){function t(i,s=zn){let r,a=nt.getTransfer(s);if(i===Si)return n.UNSIGNED_BYTE;if(i===_c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bu)return n.BYTE;if(i===ku)return n.SHORT;if(i===zr)return n.UNSIGNED_SHORT;if(i===gc)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===zi)return n.FLOAT;if(i===qt)return n.HALF_FLOAT;if(i===Gu)return n.ALPHA;if(i===Vu)return n.RGB;if(i===$i)return n.RGBA;if(i===Dn)return n.DEPTH_COMPONENT;if(i===kn)return n.DEPTH_STENCIL;if(i===vc)return n.RED;if(i===yc)return n.RED_INTEGER;if(i===cs)return n.RG;if(i===bc)return n.RG_INTEGER;if(i===Mc)return n.RGBA_INTEGER;if(i===xo||i===vo||i===yo||i===bo)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sc||i===wc||i===Tc||i===Ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Rc||i===Cc||i===Pc||i===Ic||i===Mo||i===Lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ac||i===Rc)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pc)return r.COMPRESSED_R11_EAC;if(i===Ic)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mo)return r.COMPRESSED_RG11_EAC;if(i===Lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dc||i===Nc||i===Fc||i===Uc||i===Oc||i===Bc||i===kc||i===zc||i===Hc||i===Gc||i===Vc||i===Wc||i===Xc||i===qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yc||i===Zc||i===Jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Yc)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kc||i===$c||i===So||i===jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Qb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e1=`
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

}`,_d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ka(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new gt({vertexShader:Qb,fragmentShader:e1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new be(new yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xd=class extends on{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new _d,m={},v=t.getContextAttributes(),b=null,y=null,E=[],T=[],x=new Q,M=null,C=null,A=new hi;A.viewport=new wt;let L=new hi;L.viewport=new wt;let D=[A,L],O=new hc,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ve=E[Y];return ve===void 0&&(ve=new Tr,E[Y]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(Y){let ve=E[Y];return ve===void 0&&(ve=new Tr,E[Y]=ve),ve.getGripSpace()},this.getHand=function(Y){let ve=E[Y];return ve===void 0&&(ve=new Tr,E[Y]=ve),ve.getHandSpace()};function V(Y){let ve=T.indexOf(Y.inputSource);if(ve===-1)return;let Ce=E[ve];Ce!==void 0&&(Ce.update(Y.inputSource,Y.frame,l||a),Ce.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",ne);for(let Y=0;Y<E.length;Y++){let ve=T[Y];ve!==null&&(T[Y]=null,E[Y].disconnect(ve))}P=null,k=null,p.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(b),f=null,u=null,d=null,s=null,y=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,ke=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=v.stencil?kn:Dn,ke=v.stencil?Fs:Ki);let ze={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ze),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Bt(u.textureWidth,u.textureHeight,{format:$i,type:Si,depthTexture:new Fn(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ce={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Bt(f.framebufferWidth,f.framebufferHeight,{format:$i,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ne(Y){for(let ve=0;ve<Y.removed.length;ve++){let Ce=Y.removed[ve],ke=T.indexOf(Ce);ke>=0&&(T[ke]=null,E[ke].disconnect(Ce))}for(let ve=0;ve<Y.added.length;ve++){let Ce=Y.added[ve],ke=T.indexOf(Ce);if(ke===-1){for(let ze=0;ze<E.length;ze++)if(ze>=T.length){T.push(Ce),ke=ze;break}else if(T[ze]===null){T[ze]=Ce,ke=ze;break}if(ke===-1)break}let ye=E[ke];ye&&ye.connect(Ce)}}function X(Y,ve){ve===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ve.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ve=Y.near,Ce=Y.far;p.texture!==null&&(p.depthNear>0&&(ve=p.depthNear),p.depthFar>0&&(Ce=p.depthFar)),O.near=L.near=A.near=ve,O.far=L.far=A.far=Ce,(P!==O.near||k!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,k=O.far),O.layers.mask=Y.layers.mask|6,A.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;let ke=Y.parent,ye=O.cameras;X(O,ke);for(let ze=0;ze<ye.length;ze++)X(ye[ze],ke);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),ee(Y,O,ke)};function ee(Y,ve,Ce){Ce===null?Y.matrix.copy(ve.matrixWorld):(Y.matrix.copy(Ce.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ve.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ve.projectionMatrix),Y.projectionMatrixInverse.copy(ve.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Mr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(Y){return m[Y]};let ie=null;function Re(Y,ve){if(h=ve.getViewerPose(l||a),g=ve,h!==null){let Ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ke=!1;Ce.length!==O.cameras.length&&(O.cameras.length=0,ke=!0);for(let Ve=0;Ve<Ce.length;Ve++){let tt=Ce[Ve],st=null;if(f!==null)st=f.getViewport(tt);else{let ue=d.getViewSubImage(u,tt);st=ue.viewport,Ve===0&&(e.setRenderTargetTextures(y,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(y))}let te=D[Ve];te===void 0&&(te=new hi,te.layers.enable(Ve),te.viewport=new wt,D[Ve]=te),te.matrix.fromArray(tt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(tt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(st.x,st.y,st.width,st.height),Ve===0&&(O.matrix.copy(te.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ke===!0&&O.cameras.push(te)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Ve=d.getDepthInformation(Ce[0]);Ve&&Ve.isValid&&Ve.texture&&p.init(Ve,s.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let Ve=0;Ve<Ce.length;Ve++){let tt=Ce[Ve].camera;if(tt){let st=m[tt];st||(st=new ka,m[tt]=st);let te=d.getCameraImage(tt);st.sourceTexture=te}}}}for(let Ce=0;Ce<E.length;Ce++){let ke=T[Ce],ye=E[Ce];ke!==null&&ye!==void 0&&ye.update(ke,ve,l||a)}ie&&ie(Y,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),g=null}let Ge=new gm;Ge.setAnimationLoop(Re),this.setAnimationLoop=function(Y){ie=Y},this.dispose=function(){}}},t1=new ht,Em=new Ze;Em.set(-1,0,0,0,1,0,0,0,1);function i1(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,ed(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,b,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,v,b):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ni&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ni&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),b=v.envMap,y=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(t1.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Em),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ni&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function n1(n,e,t,i){let s={},r={};function a(v,b){let y=b.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,b){let y=s[v.id];y===void 0&&(g(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",p));let E=b.program;i.updateUBOMapping(v,E);let T=e.render.frame;r[v.id]!==T&&(l(v),r[v.id]=T)}function c(v){let b=n.createBuffer(),y=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(v){let b=s[v.id],y=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,x=y.length;T<x;T++){let M=y[T];if(Array.isArray(M))for(let C=0,A=M.length;C<A;C++)h(M[C],T,C,E);else h(M,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,b,y,E){if(u(v,b,y,E)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let A=x[C],L=_(A,!0);d(A,v.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function d(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function u(v,b,y,E){let T=v.value,x=b+"_"+y;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let M=E[x],C=!1;for(let A=0;A<T.length;A++)f(T[A],M,A)===!0&&(C=!0);return C}return f(T,E,x)}function f(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let E=b[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function g(v){let b=v.uniforms,y=0,E=16;for(let x=0,M=b.length;x<M;x++){let C=Array.isArray(b[x])?b[x]:[b[x]];for(let A=0,L=C.length;A<L;A++){let D=C[A],O=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(b[x])||Array.isArray(D.value),k=y;for(let B=0,ne=O.length;B<ne;B++){let X=O[B],ee=_(X,P),ie=y%E,Re=ie%ee.boundary,Ge=ie+Re;y+=Re,Ge!==0&&E-Ge<ee.storage&&(y+=E-Ge),B===0&&(k=y),y+=ee.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((y-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}let T=y%E;return T>0&&(y+=E-T),v.__size=y,v.__cache={},this}function _(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):We("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let b=v.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var s1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mn=null;function r1(){return mn===null&&(mn=new Es(s1,16,16,cs,qt),mn.name="DFG_LUT",mn.minFilter=ii,mn.magFilter=ii,mn.wrapS=rn,mn.wrapT=rn,mn.generateMipmaps=!1,mn.needsUpdate=!0),mn}var ih=class{constructor(e={}){let{canvas:t=Op(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Si}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,p=new Set([Mc,bc,yc]),m=new Set([Si,Ki,zr,Fs,_c,xc]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,T=null,x=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,D=null,O=null,P=null,k=null;this._outputColorSpace=ti;let V=0,B=0,ne=null,X=-1,ee=null,ie=new wt,Re=new wt,Ge=null,Y=new Ae(0),ve=0,Ce=t.width,ke=t.height,ye=1,ze=null,Ct=null,Ve=new wt(0,0,Ce,ke),tt=new wt(0,0,Ce,ke),st=!1,te=new is,ue=new ql,le=!1,Ee=!1,xe=new ht,Ke=new I,Fe=new wt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function dt(){return ne===null?ye:1}let U=i;function zt(w,F){return t.getContext(w,F)}let it,Mt,me,Ft,He,Ye,R,S,H,re,j,ce,ge,Z,J,de,N,K,q,fe,oe,he,Oe;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Me,!1),U===null){let F="webgl2";if(U=zt(F,w),U===null)throw zt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(w){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Xe("WebGLRenderer: "+w.message),w}function je(){it=new gy(U),it.init(),oe=new jb(U,it),Mt=new ry(U,it,e,oe),me=new Kb(U,it),Mt.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),O=U.createFramebuffer(),P=U.createFramebuffer(),k=U.createFramebuffer(),Ft=new vy(U),He=new Ub,Ye=new $b(U,it,me,He,Mt,oe,Ft),R=new my(A),S=new b_(U),he=new ny(U,S),H=new _y(U,S,Ft,he),re=new by(U,H,S,he,Ft),K=new yy(U,Mt,Ye),J=new ay(He),j=new Fb(A,R,it,Mt,he,J),ce=new i1(A,He),ge=new Bb,Z=new Wb(it),N=new iy(A,R,me,re,g,c),de=new Jb(A,re,Mt),Oe=new n1(U,Ft,Mt,me),q=new sy(U,it,Ft),fe=new xy(U,it,Ft),Ft.programs=j.programs,A.capabilities=Mt,A.extensions=it,A.properties=He,A.renderLists=ge,A.shadowMap=de,A.state=me,A.info=Ft}_!==Si&&(C=new Sy(_,t.width,t.height,o,s,r));let ae=new xd(A,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=it.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=it.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(w){w!==void 0&&(ye=w,this.setSize(Ce,ke,!1))},this.getSize=function(w){return w.set(Ce,ke)},this.setSize=function(w,F,W=!0){if(ae.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=w,ke=F,t.width=Math.floor(w*ye),t.height=Math.floor(F*ye),W===!0&&(t.style.width=w+"px",t.style.height=F+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(Ce*ye,ke*ye).floor()},this.setDrawingBufferSize=function(w,F,W){Ce=w,ke=F,ye=W,t.width=Math.floor(w*W),t.height=Math.floor(F*W),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(_===Si){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ie)},this.getViewport=function(w){return w.copy(Ve)},this.setViewport=function(w,F,W,z){w.isVector4?Ve.set(w.x,w.y,w.z,w.w):Ve.set(w,F,W,z),me.viewport(ie.copy(Ve).multiplyScalar(dt()).round())},this.getScissor=function(w){return w.copy(tt)},this.setScissor=function(w,F,W,z){w.isVector4?tt.set(w.x,w.y,w.z,w.w):tt.set(w,F,W,z),me.scissor(Re.copy(tt).multiplyScalar(dt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(w){me.setScissorTest(st=w)},this.setOpaqueSort=function(w){ze=w},this.setTransparentSort=function(w){Ct=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,W=!0){let z=0;if(w){let G=!1;if(ne!==null){let _e=ne.texture.format;G=p.has(_e)}if(G){let _e=ne.texture.type,Pe=m.has(_e),pe=N.getClearColor(),we=N.getClearAlpha(),Ne=pe.r,Je=pe.g,lt=pe.b;Pe?(v[0]=Ne,v[1]=Je,v[2]=lt,v[3]=we,U.clearBufferuiv(U.COLOR,0,v)):(b[0]=Ne,b[1]=Je,b[2]=lt,b[3]=we,U.clearBufferiv(U.COLOR,0,b))}else z|=U.COLOR_BUFFER_BIT}F&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),N.dispose(),ge.dispose(),Z.dispose(),Ye.dispose(),He.dispose(),R.dispose(),re.dispose(),H.dispose(),he.dispose(),Oe.dispose(),j.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",tf),ae.removeEventListener("sessionend",nf),_s.stop()};function Be(w){w.preventDefault(),Pa("WebGLRenderer: Context Lost."),L=!0}function $e(){Pa("WebGLRenderer: Context Restored."),L=!1;let w=Ft.autoReset,F=de.enabled,W=de.autoUpdate,z=de.needsUpdate,G=de.type;je(),Ft.autoReset=w,de.enabled=F,de.autoUpdate=W,de.needsUpdate=z,de.type=G}function Me(w){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function xt(w){let F=w.target;F.removeEventListener("dispose",xt),Kt(F)}function Kt(w){Zn(w),He.remove(w)}function Zn(w){let F=He.get(w).programs;F!==void 0&&(F.forEach(function(W){j.releaseProgram(W)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,W,z,G,_e){F===null&&(F=rt);let Pe=G.isMesh&&G.matrixWorld.determinantAffine()<0,pe=V0(w,F,W,z,G);me.setMaterial(z,Pe);let we=W.index,Ne=1;if(z.wireframe===!0){if(we=H.getWireframeAttribute(W),we===void 0)return;Ne=2}let Je=W.drawRange,lt=W.attributes.position,Ie=Je.start*Ne,ct=(Je.start+Je.count)*Ne;_e!==null&&(Ie=Math.max(Ie,_e.start*Ne),ct=Math.min(ct,(_e.start+_e.count)*Ne)),we!==null?(Ie=Math.max(Ie,0),ct=Math.min(ct,we.count)):lt!=null&&(Ie=Math.max(Ie,0),ct=Math.min(ct,lt.count));let Ht=ct-Ie;if(Ht<0||Ht===1/0)return;he.setup(G,z,pe,W,we);let At,St=q;if(we!==null&&(At=S.get(we),St=fe,St.setIndex(At)),G.isMesh)z.wireframe===!0?(me.setLineWidth(z.wireframeLinewidth*dt()),St.setMode(U.LINES)):St.setMode(U.TRIANGLES);else if(G.isLine){let ai=z.linewidth;ai===void 0&&(ai=1),me.setLineWidth(ai*dt()),G.isLineSegments?St.setMode(U.LINES):G.isLineLoop?St.setMode(U.LINE_LOOP):St.setMode(U.LINE_STRIP)}else G.isPoints?St.setMode(U.POINTS):G.isSprite&&St.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(it.get("WEBGL_multi_draw"))St.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ai=G._multiDrawStarts,Le=G._multiDrawCounts,_i=G._multiDrawCount,pt=we?S.get(we).bytesPerElement:1,xs=He.get(z).currentProgram.getUniforms();for(let oi=0;oi<_i;oi++)xs.setValue(U,"_gl_DrawID",oi),St.render(ai[oi]/pt,Le[oi])}else if(G.isInstancedMesh)St.renderInstances(Ie,Ht,G.count);else if(W.isInstancedBufferGeometry){let ai=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Le=Math.min(W.instanceCount,ai);St.renderInstances(Ie,Ht,Le)}else St.render(Ie,Ht)};function ef(w,F,W,z){D!==null&&w.isNodeMaterial&&D.setObject(z,w),le===!0&&J.setState(w,W,!1),w.transparent===!0&&w.side===Xt&&w.forceSinglePass===!1?(w.side=ni,w.needsUpdate=!0,ua(w,F,z),w.side=ls,w.needsUpdate=!0,ua(w,F,z),w.side=Xt):ua(w,F,z)}this.compile=function(w,F,W=null){W===null&&(W=w),D!==null&&D.renderStart(w,F,W),T=Z.get(W),T.init(F),M.push(T),W.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),w!==W&&w.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),Ee=this.localClippingEnabled,le=J.init(this.clippingPlanes,Ee),le===!0&&J.setGlobalState(this.clippingPlanes,F),D!==null&&de.render(T.state.shadowsArray,W,F);let z=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let _e=G.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){let pe=_e[Pe];ef(pe,W,F,G),z.add(pe)}else ef(_e,W,F,G),z.add(_e)}),T=M.pop(),D!==null&&D.renderEnd(),z},this.compileAsync=function(w,F,W=null){let z=this.compile(w,F,W);return new Promise(G=>{function _e(){if(z.forEach(function(Pe){let we=He.get(Pe).currentProgram;(we===void 0||we.isReady())&&z.delete(Pe)}),z.size===0){G(w);return}setTimeout(_e,10)}it.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Gh=null;function H0(w){Gh&&Gh(w)}function tf(){_s.stop()}function nf(){_s.start()}let _s=new gm;_s.setAnimationLoop(H0),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(w){Gh=w,ae.setAnimationLoop(w),w===null?_s.stop():_s.start()},ae.addEventListener("sessionstart",tf),ae.addEventListener("sessionend",nf),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(w,F);let W=ae.enabled===!0&&ae.isPresenting===!0,z=C!==null&&(ne===null||W)&&C.begin(A,ne);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(F),F=ae.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,F,ne),T=Z.get(w,M.length),T.init(F),T.state.textureUnits=Ye.getTextureUnits(),M.push(T),xe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ue.setFromArrayCamera(F):te.setFromProjectionMatrix(xe,Oi,F.reversedDepth),Ee=this.localClippingEnabled,le=J.init(this.clippingPlanes,Ee),E=ge.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Pe=A.xr.getDepthSensingMesh();Pe!==null&&Vh(Pe,F,-1/0,A.sortObjects)}Vh(w,F,0,A.sortObjects),E.finish(),D!==null&&D.updateLights(T.state.lightsArray),A.sortObjects===!0&&E.sort(ze,Ct),ot=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,ot&&N.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),le===!0&&J.beginShadows();let G=T.state.shadowsArray;if(de.render(G,w,F),le===!0&&J.endShadows(),(z&&C.hasRenderPass())===!1){let Pe=E.opaque,pe=E.transmissive;if(T.setupLights(),F.isArrayCamera){let we=F.cameras;if(pe.length>0)for(let Ne=0,Je=we.length;Ne<Je;Ne++){let lt=we[Ne];rf(Pe,pe,w,lt)}ot&&N.render(w);for(let Ne=0,Je=we.length;Ne<Je;Ne++){let lt=we[Ne];sf(E,w,lt,lt.viewport)}}else pe.length>0&&rf(Pe,pe,w,F),ot&&N.render(w),sf(E,w,F)}ne!==null&&B===0&&(Ye.updateMultisampleRenderTarget(ne),Ye.updateRenderTargetMipmap(ne)),z&&C.end(A),w.isScene===!0&&w.onAfterRender(A,w,F),he.resetDefaultState(),X=-1,ee=null,M.pop(),M.length>0?(T=M[M.length-1],Ye.setTextureUnits(T.state.textureUnits),le===!0&&J.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,D!==null&&D.renderEnd()};function Vh(w,F,W,z){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Pe=F.isArrayCamera?ue:te;if(!w.frustumCulled||w.intersectsFrustum(Pe)){z&&Fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xe);let pe=re.update(w),we=w.material;we.visible&&E.push(w,pe,we,W,Fe.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Pe=F.isArrayCamera?ue:te;if(!w.frustumCulled||w.intersectsFrustum(Pe)){let pe=re.update(w),we=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Fe.copy(w.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Fe.copy(pe.boundingSphere.center)),Fe.applyMatrix4(w.matrixWorld).applyMatrix4(xe)),Array.isArray(we)){let Ne=pe.groups;for(let Je=0,lt=Ne.length;Je<lt;Je++){let Ie=Ne[Je],ct=we[Ie.materialIndex];ct&&ct.visible&&E.push(w,pe,ct,W,Fe.z,Ie,F)}}else we.visible&&E.push(w,pe,we,W,Fe.z,null,F)}}}let _e=w.children;for(let Pe=0,pe=_e.length;Pe<pe;Pe++)Vh(_e[Pe],F,W,z)}function sf(w,F,W,z){let{opaque:G,transmissive:_e,transparent:Pe}=w;T.setupLightsView(W),le===!0&&J.setGlobalState(A.clippingPlanes,W),z&&me.viewport(ie.copy(z)),G.length>0&&jo(G,F,W),_e.length>0&&jo(_e,F,W),Pe.length>0&&jo(Pe,F,W),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function rf(w,F,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Ie=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new Bt(1,1,{generateMipmaps:!0,type:Ie?qt:Si,minFilter:Bn,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let _e=T.state.transmissionRenderTarget[z.id],Pe=z.viewport||ie;_e.setSize(Pe.z*A.transmissionResolutionScale,Pe.w*A.transmissionResolutionScale);let pe=A.getRenderTarget(),we=A.getActiveCubeFace(),Ne=A.getActiveMipmapLevel();A.setRenderTarget(_e),A.getClearColor(Y),ve=A.getClearAlpha(),ve<1&&A.setClearColor(16777215,.5),A.clear(),ot&&N.render(W);let Je=A.toneMapping;A.toneMapping=fn;let lt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),le===!0&&J.setGlobalState(A.clippingPlanes,z),jo(w,W,z),Ye.updateMultisampleRenderTarget(_e),Ye.updateRenderTargetMipmap(_e),it.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ct=0,Ht=F.length;ct<Ht;ct++){let At=F[ct],{object:St,geometry:ai,material:Le,group:_i}=At;if(Le.side===Xt&&St.layers.test(z.layers)){let pt=Le.side;Le.side=ni,Le.needsUpdate=!0,af(St,W,z,ai,Le,_i),Le.side=pt,Le.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ye.updateMultisampleRenderTarget(_e),Ye.updateRenderTargetMipmap(_e))}A.setRenderTarget(pe,we,Ne),A.setClearColor(Y,ve),lt!==void 0&&(z.viewport=lt),A.toneMapping=Je}function jo(w,F,W){let z=F.isScene===!0?F.overrideMaterial:null;for(let G=0,_e=w.length;G<_e;G++){let Pe=w[G],{object:pe,geometry:we,group:Ne}=Pe,Je=Pe.material;Je.allowOverride===!0&&z!==null&&(Je=z),pe.layers.test(W.layers)&&af(pe,F,W,we,Je,Ne)}}function af(w,F,W,z,G,_e){D!==null&&G.isNodeMaterial&&D.setObject(w,G),w.onBeforeRender(A,F,W,z,G,_e),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(A,F,W,z,w,_e),G.transparent===!0&&G.side===Xt&&G.forceSinglePass===!1?(G.side=ni,G.needsUpdate=!0,A.renderBufferDirect(W,F,z,G,w,_e),G.side=ls,G.needsUpdate=!0,A.renderBufferDirect(W,F,z,G,w,_e),G.side=Xt):A.renderBufferDirect(W,F,z,G,w,_e),w.onAfterRender(A,F,W,z,G,_e)}function of(w){let F=0;for(let W of w)W.texture!==null&&F++;return F}function ua(w,F,W){F.isScene!==!0&&(F=rt);let z=He.get(w),G=T.state.lights,_e=T.state.shadowsArray,Pe=G.state.version,pe=j.getParameters(w,G.state,_e,F,W,T.state.lightProbeGridArray),we=j.getProgramCacheKey(pe),Ne=z.programs;z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;let Je=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;z.envMap=R.get(w.envMap||z.environment,Je),z.envMapRotation=z.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ne===void 0&&(w.addEventListener("dispose",xt),Ne=new Map,z.programs=Ne,z.programVariants=new Map);let lt=Ne.get(we);if(lt!==void 0){if(z.currentProgram===lt&&z.lightsStateVersion===Pe)return cf(w,pe),lt}else pe.uniforms=j.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,W,pe),w.onBeforeCompile(pe,A),lt=j.acquireProgram(pe,we),Ne.set(we,lt),z.uniforms=pe.uniforms;let Ie=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=J.uniform),cf(w,pe),z.needsLights=X0(w),z.lightsStateVersion=Pe,z.needsLights&&(Ie.ambientLightColor.value=G.state.ambient,Ie.lightProbe.value=G.state.probe,Ie.sunLights.value=G.state.sun,Ie.sunLightShadows.value=G.state.sunShadow,Ie.directionalLights.value=G.state.directional,Ie.directionalLightShadows.value=G.state.directionalShadow,Ie.spotLights.value=G.state.spot,Ie.spotLightShadows.value=G.state.spotShadow,Ie.rectAreaLights.value=G.state.rectArea,Ie.ltc_1.value=G.state.rectAreaLTC1,Ie.ltc_2.value=G.state.rectAreaLTC2,Ie.pointLights.value=G.state.point,Ie.pointLightShadows.value=G.state.pointShadow,Ie.hemisphereLights.value=G.state.hemi,Ie.sunShadowMatrix.value=G.state.sunShadowMatrix,Ie.sunShadowCascade.value=G.state.sunShadowCascade,Ie.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ie.spotLightMatrix.value=G.state.spotLightMatrix,Ie.spotLightMap.value=G.state.spotLightMap,Ie.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=of(T.state.lightProbeGridArray),z.currentProgram=lt,z.uniformsList=null,lt}function G0(w,F,W,z,G){let _e=He.get(w),Pe=_e.currentProgram.id+","+z+","+G,pe=_e.programVariants.get(Pe);return pe===void 0?(pe=ua(w,F,W),_e.programVariants.set(Pe,pe)):(_e.currentProgram=pe,_e.uniformsList=null,_e.outputColorSpace=z,_e.toneMapping=G),pe}function lf(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Hr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function cf(w,F){let W=He.get(w);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function V0(w,F,W,z,G){F.isScene!==!0&&(F=rt),Ye.resetTextureUnits();let _e=F.fog,Pe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,pe=ne===null?A.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:nt.workingColorSpace,we=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ne=R.get(z.envMap||Pe,we),Je=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,lt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ie=!!W.morphAttributes.position,ct=!!W.morphAttributes.normal,Ht=!!W.morphAttributes.color,At=fn;z.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(At=A.toneMapping);let St=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ai=St!==void 0?St.length:0,Le=He.get(z),_i=T.state.lights;if(le===!0&&(Ee===!0||w!==ee)){let Dt=w===ee&&z.id===X;J.setState(z,w,Dt)}let pt=!1,xs=!1;z.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==_i.state.version||G.isBatchedMesh&&Le.batching===!1||!G.isBatchedMesh&&Le.batching===!0||G.isBatchedMesh&&Le.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Le.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Le.instancing===!1||!G.isInstancedMesh&&Le.instancing===!0||G.isSkinnedMesh&&Le.skinning===!1||!G.isSkinnedMesh&&Le.skinning===!0||G.isInstancedMesh&&Le.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Le.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Le.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Le.instancingMorph===!1&&G.morphTexture!==null||Le.envMap!==Ne||z.fog===!0&&Le.fog!==_e||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==J.numPlanes||Le.numIntersection!==J.numIntersection)||Le.vertexAlphas!==Je||Le.vertexTangents!==lt||Le.morphTargets!==Ie||Le.morphNormals!==ct||Le.morphColors!==Ht||Le.morphTargetsCount!==ai||Le.numLightProbeGrids!==of(T.state.lightProbeGridArray)?pt=!0:(Le.outputColorSpace!==pe||Le.toneMapping!==At)&&(xs=!0):(pt=!0,Le.__version=z.version);let oi=Le.currentProgram;(pt===!0||xs===!0)&&(oi=xs===!0?G0(z,F,G,pe,At):ua(z,F,G),D&&z.isNodeMaterial&&D.onUpdateProgram(z,oi,Le));let Qo=!1,Jn=!1,vs=!1,ut=oi.getUniforms(),ei=Le.uniforms;if(me.useProgram(oi.program)&&(Qo=!0,Jn=!0,vs=!0),z.id!==X&&(X=z.id,Jn=!0),Qo||ee!==w){me.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ut.setValue(U,"projectionMatrix",w.projectionMatrix),ut.setValue(U,"viewMatrix",w.matrixWorldInverse);let $t=ut.map.cameraPosition;$t!==void 0&&$t.setValue(U,Ke.setFromMatrixPosition(w.matrixWorld)),Mt.logarithmicDepthBuffer&&ut.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ut.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),ee!==w&&(ee=w,Jn=!0,vs=!0)}if(Le.needsLights&&(_i.state.sunShadowMap.length>0&&ut.setValue(U,"sunShadowMap",_i.state.sunShadowMap,Ye),_i.state.directionalShadowMap.length>0&&ut.setValue(U,"directionalShadowMap",_i.state.directionalShadowMap,Ye),_i.state.spotShadowMap.length>0&&ut.setValue(U,"spotShadowMap",_i.state.spotShadowMap,Ye),_i.state.pointShadowMap.length>0&&ut.setValue(U,"pointShadowMap",_i.state.pointShadowMap,Ye)),G.isSkinnedMesh){ut.setOptional(U,G,"bindMatrix"),ut.setOptional(U,G,"bindMatrixInverse");let Dt=G.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ut.setValue(U,"boneTexture",Dt.boneTexture,Ye))}G.isBatchedMesh&&(ut.setOptional(U,G,"batchingTexture"),ut.setValue(U,"batchingTexture",G._matricesTexture,Ye),ut.setOptional(U,G,"batchingIdTexture"),ut.setValue(U,"batchingIdTexture",G._indirectTexture,Ye),ut.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&ut.setValue(U,"batchingColorTexture",G._colorsTexture,Ye));let Vi=W.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&K.update(G,W,oi),(Jn||Le.receiveShadow!==G.receiveShadow)&&(Le.receiveShadow=G.receiveShadow,ut.setValue(U,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(ei.envMapIntensity.value=F.environmentIntensity),ei.dfgLUT!==void 0&&(ei.dfgLUT.value=r1()),Jn){if(ut.setValue(U,"toneMappingExposure",A.toneMappingExposure),Le.needsLights&&W0(ei,vs),_e&&z.fog===!0&&ce.refreshFogUniforms(ei,_e),ce.refreshMaterialUniforms(ei,z,ye,ke,T.state.transmissionRenderTarget[w.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Dt=y,$t=0;for(let wn of T.state.lightProbeGridArray)wn.texture!==null&&(Dt.textures[$t]=wn.texture,Dt.min[$t]=wn.boundingBox.min,Dt.max[$t]=wn.boundingBox.max,Dt.resolution[$t]=wn.resolution,$t++);for(let wn in Dt)Dt[wn].length=$t;ei.probesSH.value=Dt.textures,ei.probesMin.value=Dt.min,ei.probesMax.value=Dt.max,ei.probesResolution.value=Dt.resolution}Hr.upload(U,lf(Le),ei,Ye)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Hr.upload(U,lf(Le),ei,Ye),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ut.setValue(U,"center",G.center),ut.setValue(U,"modelViewMatrix",G.modelViewMatrix),ut.setValue(U,"normalMatrix",G.normalMatrix),ut.setValue(U,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Dt=z.uniformsGroups;for(let $t=0,wn=Dt.length;$t<wn;$t++){let uf=Dt[$t];Oe.update(uf,oi),Oe.bind(uf,oi)}}return oi}function W0(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function X0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(w,F,W){let z=He.get(w);z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),He.get(w.texture).__webglTexture=F,He.get(w.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let W=He.get(w);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,W=0){ne=w,V=F,B=W;let z=null,G=!1,_e=!1;if(w){let pe=He.get(w);if(pe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(U.FRAMEBUFFER,pe.__webglFramebuffer),ie.copy(w.viewport),Re.copy(w.scissor),Ge=w.scissorTest,me.viewport(ie),me.scissor(Re),me.setScissorTest(Ge),X=-1;return}else if(pe.__webglFramebuffer===void 0)Ye.setupRenderTarget(w);else if(pe.__hasExternalTextures)Ye.rebindTextures(w,He.get(w.texture).__webglTexture,He.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Je=w.depthTexture;if(pe.__boundDepthTexture!==Je){if(Je!==null&&He.has(Je)&&(w.width!==Je.image.width||w.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(w)}}let we=w.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(_e=!0);let Ne=He.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ne[F])?z=Ne[F][W]:z=Ne[F],G=!0):w.samples>0&&Ye.useMultisampledRTT(w)===!1?z=He.get(w).__webglMultisampledFramebuffer:Array.isArray(Ne)?z=Ne[W]:z=Ne,ie.copy(w.viewport),Re.copy(w.scissor),Ge=w.scissorTest}else ie.copy(Ve).multiplyScalar(ye).floor(),Re.copy(tt).multiplyScalar(ye).floor(),Ge=st;if(W!==0&&(z=O),me.bindFramebuffer(U.FRAMEBUFFER,z)&&me.drawBuffers(w,z),me.viewport(ie),me.scissor(Re),me.setScissorTest(Ge),G){let pe=He.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,pe.__webglTexture,W)}else if(_e){let pe=F;for(let we=0;we<w.textures.length;we++){let Ne=He.get(w.textures[we]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+we,Ne.__webglTexture,W,pe)}}else if(w!==null&&W!==0){let pe=He.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pe.__webglTexture,W)}X=-1};function hf(w){let F=He.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Mt.textureFormatReadable(w.format),F.__typeReadable=Mt.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,W,z,G,_e,Pe,pe=0){if(!(w&&w.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe],Array.isArray(we)&&(we=we[0])),we){me.bindFramebuffer(U.FRAMEBUFFER,we);try{let Ne=w.textures[pe],Je=Ne.format,lt=Ne.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);let Ie=hf(Ne);if(Ie.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-z&&W>=0&&W<=w.height-G&&U.readPixels(F,W,z,G,oe.convert(Je),oe.convert(lt),_e)}finally{let Ne=ne!==null?He.get(ne).__webglFramebuffer:null;me.bindFramebuffer(U.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(w,F,W,z,G,_e,Pe,pe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe],Array.isArray(we)&&(we=we[0])),we)if(F>=0&&F<=w.width-z&&W>=0&&W<=w.height-G){me.bindFramebuffer(U.FRAMEBUFFER,we);let Ne=w.textures[pe],Je=Ne.format,lt=Ne.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);let Ie=hf(Ne);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ct),U.bufferData(U.PIXEL_PACK_BUFFER,_e.byteLength,U.STREAM_READ),U.readPixels(F,W,z,G,oe.convert(Je),oe.convert(lt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Ht=ne!==null?He.get(ne).__webglFramebuffer:null;me.bindFramebuffer(U.FRAMEBUFFER,Ht);let At=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await kp(U,At,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ct),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,_e),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ct),U.deleteSync(At),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,W=0){let z=Math.pow(2,-W),G=Math.floor(w.image.width*z),_e=Math.floor(w.image.height*z),Pe=F!==null?F.x:0,pe=F!==null?F.y:0;Ye.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Pe,pe,G,_e),me.unbindTexture()},this.copyTextureToTexture=function(w,F,W=null,z=null,G=0,_e=0){let Pe,pe,we,Ne,Je,lt,Ie,ct,Ht,At=w.isCompressedTexture?w.mipmaps[_e]:w.image;if(W!==null)Pe=W.max.x-W.min.x,pe=W.max.y-W.min.y,we=W.isBox3?W.max.z-W.min.z:1,Ne=W.min.x,Je=W.min.y,lt=W.isBox3?W.min.z:0;else{let ut=Math.pow(2,-G);Pe=Math.floor(At.width*ut),pe=Math.floor(At.height*ut),w.isDataArrayTexture?we=At.depth:w.isData3DTexture?we=Math.floor(At.depth*ut):we=1,Ne=0,Je=0,lt=0}z!==null?(Ie=z.x,ct=z.y,Ht=z.z):(Ie=0,ct=0,Ht=0);let St=oe.convert(F.format),ai=oe.convert(F.type),Le;F.isData3DTexture?(Ye.setTexture3D(F,0),Le=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ye.setTexture2DArray(F,0),Le=U.TEXTURE_2D_ARRAY):(Ye.setTexture2D(F,0),Le=U.TEXTURE_2D),me.activeTexture(U.TEXTURE0),me.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),me.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),me.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let _i=me.getParameter(U.UNPACK_ROW_LENGTH),pt=me.getParameter(U.UNPACK_IMAGE_HEIGHT),xs=me.getParameter(U.UNPACK_SKIP_PIXELS),oi=me.getParameter(U.UNPACK_SKIP_ROWS),Qo=me.getParameter(U.UNPACK_SKIP_IMAGES);me.pixelStorei(U.UNPACK_ROW_LENGTH,At.width),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,At.height),me.pixelStorei(U.UNPACK_SKIP_PIXELS,Ne),me.pixelStorei(U.UNPACK_SKIP_ROWS,Je),me.pixelStorei(U.UNPACK_SKIP_IMAGES,lt);let Jn=w.isDataArrayTexture||w.isData3DTexture,vs=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let ut=He.get(w),ei=He.get(F),Vi=He.get(ut.__renderTarget),Dt=He.get(ei.__renderTarget);me.bindFramebuffer(U.READ_FRAMEBUFFER,Vi.__webglFramebuffer),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let $t=0;$t<we;$t++)Jn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.get(w).__webglTexture,G,lt+$t),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.get(F).__webglTexture,_e,Ht+$t)),U.blitFramebuffer(Ne,Je,Ne+Pe,Je+pe,Ie,ct,Ie+Pe,ct+pe,U.DEPTH_BUFFER_BIT,U.NEAREST);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||He.has(w)){let ut=He.get(w),ei=He.get(F);me.bindFramebuffer(U.READ_FRAMEBUFFER,P),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let Vi=0;Vi<we;Vi++)Jn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ut.__webglTexture,G,lt+Vi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ut.__webglTexture,G),vs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ei.__webglTexture,_e,Ht+Vi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ei.__webglTexture,_e),G!==0?U.blitFramebuffer(Ne,Je,Ne+Pe,Je+pe,Ie,ct,Ie+Pe,ct+pe,U.COLOR_BUFFER_BIT,U.NEAREST):vs?U.copyTexSubImage3D(Le,_e,Ie,ct,Ht+Vi,Ne,Je,Pe,pe):U.copyTexSubImage2D(Le,_e,Ie,ct,Ne,Je,Pe,pe);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else vs?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Le,_e,Ie,ct,Ht,Pe,pe,we,St,ai,At.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Le,_e,Ie,ct,Ht,Pe,pe,we,St,At.data):U.texSubImage3D(Le,_e,Ie,ct,Ht,Pe,pe,we,St,ai,At):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,_e,Ie,ct,Pe,pe,St,ai,At.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,_e,Ie,ct,At.width,At.height,St,At.data):U.texSubImage2D(U.TEXTURE_2D,_e,Ie,ct,Pe,pe,St,ai,At);me.pixelStorei(U.UNPACK_ROW_LENGTH,_i),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pt),me.pixelStorei(U.UNPACK_SKIP_PIXELS,xs),me.pixelStorei(U.UNPACK_SKIP_ROWS,oi),me.pixelStorei(U.UNPACK_SKIP_IMAGES,Qo),_e===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Le),me.unbindTexture()},this.initRenderTarget=function(w){He.get(w).__webglFramebuffer===void 0&&Ye.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ye.setTextureCube(w,0):w.isData3DTexture?Ye.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ye.setTexture2DArray(w,0):Ye.setTexture2D(w,0),me.unbindTexture()},this.resetState=function(){V=0,B=0,ne=null,me.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Wr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Di=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},a1=new Is(-1,1,1,-1,0,1),vd=class extends mt{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}},o1=new vd,hs=class{constructor(e){this._mesh=new be(o1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,a1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ah=class extends Di{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ji.clone(e.uniforms),this.material=new gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new hs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Co=class extends Di{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},oh=class extends Di{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var lh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Q);this._width=i.width,this._height=i.height,t=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ah(Wr),this.copyPass.material.blending=On,this.timer=new oo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Co!==void 0&&(a instanceof Co?i=!0:a instanceof oh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ch=class extends Di{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ae}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Am={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Xr=class n extends Di{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Q(e.x,e.y):new Q(256,256),this.clearColor=new Ae(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(r,a,{type:qt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Bt(r,a,{type:qt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Bt(r,a,{type:qt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Am;this.highPassUniforms=ji.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Q(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ji.clone(Wr.uniforms),this.blendMaterial=new gt({uniforms:this.copyUniforms,vertexShader:Wr.vertexShader,fragmentShader:Wr.fragmentShader,premultipliedAlpha:!0,blending:Ji,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ae,this._oldClearAlpha=1,this._basic=new un,this._fsQuad=new hs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Q(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new gt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Xr.BlurDirectionX=new Q(1,0);Xr.BlurDirectionY=new Q(0,1);var Po={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var hh=class extends Di{constructor(){super(),this.isOutputPass=!0,this.uniforms=ji.clone(Po.uniforms),this.material=new Dr({name:Po.name,uniforms:this.uniforms,vertexShader:Po.vertexShader,fragmentShader:Po.fragmentShader}),this._fsQuad=new hs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nt.getTransfer(this._outputColorSpace)===ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ho?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===uo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ds?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===go?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===po&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var uh=class extends Ts{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new dn;e.deleteAttribute("uv");let t=new Wt({side:ni}),i=new Wt,s=new Un(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new be(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ts(e,i,6),o=new Ut;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new be(e,qr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new be(e,qr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new be(e,qr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new be(e,qr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new be(e,qr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new be(e,qr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function qr(n){return new to({color:0,emissive:16777215,emissiveIntensity:n})}var Io=new I;function Hi(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Io.copy(e),Io[i]=0,Io.normalize();let l=.5*a/(a+o),h=1-Io.angleTo(n)/c;return Math.sign(Io[t])===1?h*l:o/(a+o)+l+l*(1-h)}var _n=class n extends dn{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new I,l=new I,h=new I(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,_=new I,p=.5/a;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(c.fromArray(d,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),d[m+0]=h.x*Math.sign(c.x)+l.x*r,d[m+1]=h.y*Math.sign(c.y)+l.y*r,d[m+2]=h.z*Math.sign(c.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[v+0]=Hi(_,l,"z","y",r,i),f[v+1]=1-Hi(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),f[v+0]=1-Hi(_,l,"z","y",r,i),f[v+1]=1-Hi(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),f[v+0]=1-Hi(_,l,"x","z",r,e),f[v+1]=Hi(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),f[v+0]=1-Hi(_,l,"x","z",r,e),f[v+1]=1-Hi(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),f[v+0]=1-Hi(_,l,"x","y",r,e),f[v+1]=1-Hi(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),f[v+0]=Hi(_,l,"x","y",r,e),f[v+1]=1-Hi(_,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function l1(){let n=new ao,e=[],t=[],i=[];for(let s=0;s<=4;s++){let r=s/4;for(let a=0;a<=6;a++){let o=(a-3)/3,c=[.045,.23,.345,.36,.235][s],l=r-Math.pow(r,4)*(.105*o**4+(a===3?.09:0));e.push(o*c,l,r*(.19*o*o+.06*o)+.24*Math.sin(l*2.4)-.12*l),t.push(o,r);let h=7*s+a;a&&s&&i.push(h-8,h-7,h,h-8,h,h-1)}}return n.setAttribute("position",new qe(e,3)),n.setAttribute("uv",new qe(t,2)),n.setIndex(i),n.computeVertexNormals(),n}function Rm(n){let e=l1(),t=[],i=[],s=[],r=[],a=57688;function o(){return a=Math.imul(1664525,a)+1013904223>>>0,a/4294967296}let c=Math.PI*2,l=n.qualityName==="low"?3100:4450;for(let f=0;f<l+600;f++){let g=f>=l,_=o()*c,p=1-Math.sqrt(1-o()),m=1.95*(1-p)**.9+.025,v=Math.cos(_),b=Math.sin(_),y=.45*Math.sin(_*9+p*25+Math.sin(_*4-p*22)*3)+.32*Math.sin(_*15-p*51)+.23*Math.cos(_*22+p*68),E=o()**2*.51,T=Math.min(1,(1-p)*6),x=g?m*Math.sqrt(o())*.84:m+T*(.115+.185*y-E),M=.62+4.7*p+T*(E*.31-.095*y-.055*o()),C=(.115+o()*.105)*(.68+.32*T),A=.46+(o()-.5)*1.7,L=_+(o()-.5)*1.65,D=o()*c,O=pn.clamp(.1+.37*p+.43*o()+y*.32-E,0,1),P=new Ae("#cf1659").lerp(new Ae("#ff7eaf"),Math.min(O*2,1)).lerp(new Ae("#ffebdc"),Math.max(0,O*2-1));P.multiplyScalar((1.18+y*.43)*Math.exp(-4.8*E)*(.79+.21*v+.15*Math.sin(p*16+4*_))),g&&P.multiplyScalar(.35);let k=o()<.7?5:3;for(let V=0;V<k;V++)t.push(x*v,M,x*b,C*(.8+.4*o())),i.push(L,A,D+c*V/k+.23*o(),o()*.72),s.push(P.r,P.g,P.b),r.push(o(),o(),o(),o())}for(let[f,g,_]of[["root",t,4],["axis",i,4],["tint",s,3],["seed",r,4]])e.setAttribute(f,new As(new Float32Array(g),_));e.instanceCount=t.length/4;let h={start:{value:0},time:{value:0},progress:{value:0},palette:{value:new Ae}},d=new gt({uniforms:h,side:Xt,vertexShader:`
      uniform float time, progress, start;
      attribute vec4 root, axis, seed;
      attribute vec3 tint;
      varying vec2 coord;
      varying vec3 shade, N, V;
      mat2 turn(float a) { float c=cos(a), b=sin(a); return mat2(c,b,-b,c); }
      void main(){
        coord = uv;
        vec3 center = root.xyz;
        float flight = 0.;
        float breeze = sin(time*1.6+root.y*4.+axis.x*3.)*.055;
        if(progress < 1.){
          float delay = 0.23*seed.w + 0.36*(root.y-0.5)/5.;
          flight = 1.-smoothstep(delay*.63, .53+delay*.78, progress);
          float wide = smoothstep(.15, .96, flight);
          float speed = .14+.18*seed.w;
          float angle = atan(root.z,root.x) + flight*(7.+3.*seed.x)
            + wide*(mod(start*speed+6.28*seed.y,6.2831853)+(time-start)*speed);
          float radial = length(root.xz) + flight*(1.6+seed.y*2.1) + wide*seed.z*9.;
          center.xz = radial*vec2(cos(angle),sin(angle));
          center.y = mix(root.y, 3.+9.*(seed.x-.5)+sin(time+10.*seed.z), wide)
            + flight*(1.-flight)*sin(seed.w*27.+time)*4.;
        }
        vec3 front = vec3(cos(axis.x)*cos(axis.y),sin(axis.y),sin(axis.x)*cos(axis.y));
        vec3 right = vec3(sin(axis.x),0.,-cos(axis.x));
        mat3 basis = mat3(right,cross(front,right),front);
        vec3 pos = position, n = normal;
        mat2 tilt = turn(axis.w+breeze+flight*(mod(start*1.9,6.2831853)+(time-start)*1.9+seed.x*9.));
        mat2 spin = turn(axis.z+flight*(seed.y*7.+mod(start,6.2831853)+time-start));
        pos.yz = tilt*pos.yz; n.yz = tilt*n.yz;
        pos.xy = spin*pos.xy; n.xy = spin*n.xy;
        float size = root.w * (1.-.42*flight*(1.-seed.y)) * (1.-smoothstep(.1,.94,flight)*(.96-.63*pow(seed.w,5.)));
        vec4 view = modelViewMatrix*vec4(center+basis*pos*size,1.);
        N = normalMatrix*basis*n;
        V = -view.xyz;
        shade = mix(tint, vec3(1.3,.26,.49)+vec3(.5)*seed.z, flight*.65);
        gl_Position = projectionMatrix*view;
      }`,fragmentShader:`
      uniform vec3 palette;
      varying vec2 coord;
      varying vec3 shade, N, V;
      void main(){
        vec3 n = normalize(N), v = normalize(V);
        if(dot(n,v)<0.) n = -n;
        vec3 l = normalize(vec3(.62,.74,.52));
        float silk = pow(max(dot(n,normalize(l+v)),0.),14.);
        float light = .57+.57*max(dot(n,l),0.)+.24*abs(dot(n,l));
        float edge = smoothstep(.91,1.,max(abs(coord.x),coord.y));
        float vein = cos(28.*coord.x+2.*sin(coord.y*5.+coord.x*3.));
        vec3 c = shade * light * (.31+.89*coord.y+.04*vein);
        c += sqrt(shade)*vec3(.36,.24,.19)*(silk+.53*edge+pow(1.-dot(n,v),3.));
        gl_FragColor = vec4(c*palette,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new be(e,d);return u.frustumCulled=!1,n.treeGroup.add(u),(f,g)=>{h.progress.value=g,h.time.value=n.reducedMotion?0:f,g===0&&(h.start.value=h.time.value),n._paletteTint&&h.palette.value.copy(n._paletteTint)}}var Yr=class n extends be{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=t.color!==void 0?new Ae(t.color):new Ae(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Pi,d=new I,u=new I,f=new I,g=new ht,_=new I(0,0,-1),p=new wt,m=new I,v=new I,b=new wt,y=new ht,E=new Bt(r,a,{samples:l,type:qt}),T=new gt({name:c.name!==void 0?c.name:"unspecified",uniforms:ji.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=E.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=y,this.material=T,this.onBeforeRender=function(x,M,C){let A=this.getReflectionCamera(C);if(u.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(C.matrixWorld),g.extractRotation(i.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),m.subVectors(u,f),m.dot(d)>0===!0&&this.forceUpdate===!1)return;m.reflect(d).negate(),m.add(u),g.extractRotation(C.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(f),v.subVectors(u,_),v.reflect(d).negate(),v.add(u),A.position.copy(m),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(d),A.lookAt(v),A.far=C.far,A.updateMatrixWorld(),A.projectionMatrix.copy(C.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(A.projectionMatrix),y.multiply(A.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(d,u),h.applyMatrix4(A.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let D=A.projectionMatrix;A.isOrthographicCamera?(b.x=(Math.sign(p.x)+D.elements[8])/D.elements[0],b.y=(Math.sign(p.y)+D.elements[9])/D.elements[5],b.z=-C.far,b.w=1):(b.x=(Math.sign(p.x)+D.elements[8])/D.elements[0],b.y=(Math.sign(p.y)+D.elements[9])/D.elements[5],b.z=-1,b.w=(1+D.elements[10])/D.elements[14]),p.multiplyScalar(2/p.dot(b)),D.elements[2]=p.x,D.elements[6]=p.y,A.isOrthographicCamera?(D.elements[10]=p.z-o,D.elements[14]=p.w-1):(D.elements[10]=p.z+1-o,D.elements[14]=p.w),i.visible=!1;let O=x.getRenderTarget(),P=x.xr.enabled,k=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(E),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(M,A),x.xr.enabled=P,x.shadowMap.autoUpdate=k,x.setRenderTarget(O);let V=C.viewport;V!==void 0&&x.state.viewport(V),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()},this.getReflectionCamera=function(x){let M=this._reflectionCameras.get(x);return M===void 0&&(M=x.clone(),this._reflectionCameras.set(x,M)),M}}};Yr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Cm=`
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
`,c1=`
  ${Cm}
  uniform float time;
  uniform vec2 shift;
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
    vec2 q=vec2(v.x,v.y-.43*v.x-.055*sin(v.x*6.));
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
    c*=.42;
    c+=mix(vec3(.61,.76,1.),vec3(1.,.79,.65),dust)*s;
    gl_FragColor=vec4(c,1.);
  }
`,h1=`
  ${Cm}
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
    c=mix(c,vec3(.21,.123,.259),smoothstep(3.,10.,r));
    gl_FragColor=vec4(c*.59,1.-smoothstep(3.7,11.,r+drift*1.6));
  }
`;function u1(n){let e=new mt,t=new Float32Array(3*5600);for(let s=0;s<t.length;s++)t[s]=Math.random();e.setAttribute("position",new Vt(t,3));let i=new ns(e,new gt({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));return i.frustumCulled=!1,i.renderOrder=8,i}function Pm(n){let e=new Uint8Array(262144),t=1214;for(let h=0;h<e.length;h++)t=Math.imul(t,1664525)+1013904223>>>0,e[h]=t>>>24;let i=new Es(e,256,256);i.wrapS=i.wrapT=vr,i.minFilter=i.magFilter=ii,i.needsUpdate=!0;let s={field:{value:i},shift:{value:new Q},time:{value:0},scale:{value:1},gold:{value:0},storm:{value:0},density:{value:.45}},r=new be(new yi(2,2),new gt({uniforms:s,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec2 screen;
      void main(){
        screen=position.xy/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
        gl_Position=vec4(position.xy,.999,1.);
      }
    `,fragmentShader:c1}));r.frustumCulled=!1,r.renderOrder=-1e3;let a=new Yr(new yi(120,120),{textureWidth:512,textureHeight:384,multisample:0,shader:{uniforms:{...Yr.ReflectorShader.uniforms,field:{value:null}},vertexShader:`
        uniform mat4 textureMatrix;
        varying vec4 projected;
        varying vec2 p;
        void main(){
          p=position.xy;
          projected=textureMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }
      `,fragmentShader:h1}});a.material.uniforms.field.value=i,a.material.transparent=!0,a.material.depthWrite=!1,a.renderOrder=-10,a.rotation.x=-Math.PI/2;let o=a.onBeforeRender,c=-1;a.onBeforeRender=function(...h){let d=performance.now();c>=0&&d-c<(n.qualityName==="low"?110:54)||(c=d,o.apply(this,h))},n.scene.add(r,a,u1(s));let l=0;return(h,d)=>{s.time.value+=(h-l)*(n.reducedMotion?.09:1)*(1+2.4*n._storm),l=h,s.storm.value=n._storm,s.gold.value+=((n._goldSnow?1:0)-s.gold.value)*.08,s.density.value=.43*n.quality.snow+.16*(1-d),s.scale.value=n.height*n.dpr*.5/Math.tan(pn.degToRad(n.camera.fov)*.5);let{x:u,y:f}=n.camera.position;s.shift.value.set(-u*.009,(f-4)*-.008)}}function Im(n){let e=new Rt;n.treeGroup.add(e);let t={reveal:{value:0},clock:{value:0}};for(let s=0;s<2;s++){let r=[],a=[],o=[];for(let h=0;h<=512;h++){let d=h/512,u=16.8*d+.1+s*.065,f=.045+.89*d+.032*Math.sin(3*u+.6)+.013*Math.sin(u*5)+s*.027;for(let g=0;g<=12;g++){let _=g/12-.5,p=_*(.29-.16*d)*(s?.38:1),m=Math.sin(u*1.7)*.94,v=1.95*Math.pow(1-f,.9)+.36-.17*d+.054*Math.sin(u*4)+p*Math.sin(m)+.02*Math.sin(13*_+u);r.push(v*Math.cos(u),.62+4.7*f+p*Math.cos(m),v*Math.sin(u)),a.push(d,_+.5);let b=h*13+g;h*g&&o.push(b-14,b-13,b,b-14,b,b-1)}}let c=new mt;c.setAttribute("position",new qe(r,3)),c.setAttribute("uv",new qe(a,2)),c.setIndex(o);let l=new gt({uniforms:t,transparent:!0,depthWrite:!1,side:Xt,vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st; uniform float reveal,clock;
      void main(){
        float v=st.y, d=min(v,1.-v);
        float seam=1.-smoothstep(.012,.036,d);
        float fold=sin(v*18.+st.x*93.);
        float spark=pow(max(0.,cos(st.x*116.-clock*1.6)),16.);
        vec3 c=mix(vec3(1.,.32,.42),vec3(1.8,1.05,.64),seam);
        float alpha=.25+.11*fold+.07*cos(v*89.)+.54*seam;
        gl_FragColor=vec4(c*(1.+spark*.9+.14*fold),alpha*smoothstep(st.x,st.x+.08,reveal));
      }`});e.add(new be(c,l))}let i=new Rt;n.scene.add(i);for(let s=0;s<22;s++){let r=new yi(1,1,160,1),a=new gt({uniforms:{phase:{value:s},p:{value:0}},transparent:!0,depthWrite:!1,blending:Ji,side:Xt,vertexShader:`uniform float phase,p; varying vec2 st;
        void main(){
          st=uv; float t=p-.23*(1.-uv.x);
          float a=phase*.9-13.*t+.09*sin(phase*81.);
          float r=8.*pow(1.-t,2.)+.39+.23*sin(phase);
          float y=.5+5.*t+sin(a*.8+phase*.24)*(1.-t)*1.95;
          vec4 pos=modelViewMatrix*vec4(r*cos(a),y,r*sin(a),1.);
          pos.y+=(uv.y-.5)*(.049+.23*mod(phase,2.))*uv.x;
          gl_Position=projectionMatrix*pos;
        }`,fragmentShader:`varying vec2 st; uniform float p;
        void main(){
          float f=pow(1.-abs(st.y*2.-1.),3.)*st.x*st.x;
          gl_FragColor=vec4(4.4,2.21,1.09,f*smoothstep(.01,.25,p)*(1.-smoothstep(.74,1.,p)));
        }`}),o=new be(r,a);o.frustumCulled=!1,i.add(o)}return(s,r)=>{if(t.clock.value=s,t.reveal.value=(r-.46)*2.2,i.visible=r>0&&r<1,i.visible)for(let a of i.children)a.material.uniforms.p.value=r}}var xn=Math.PI*2,Jr=Object.freeze({baseY:.62,height:4.7,baseRadius:1.95,starY:5.64}),us=Object.freeze({targetY:2.83,radiusX:2.7,radiusY:3.72}),Lo=Object.freeze({high:{dpr:1.75,bloom:!0,snow:1,density:1},medium:{dpr:1.35,bloom:!0,snow:.74,density:.78},low:{dpr:1,bloom:!1,snow:.5,density:.5}}),Zr=Object.freeze([{id:"rose",name:"\u73AB\u7470",lights:["#ffd8c4","#ffb4d0","#fff0d6"],ornaments:["#ff90b8","#ffb0cd","#ffd3e1","#e9b576"],key:"#ffe2d0",fill:"#ff598f",rim:"#ff9bbd",tint:"#ffffff",lightCore:"#ffd7a2"},{id:"champagne",name:"\u9999\u69DF",lights:["#ffe0ad","#fff0cf","#ffd0b0"],ornaments:["#ffe2c4","#f3c084","#fff0da","#e4aa6a"],key:"#ffe6c5",fill:"#ffb06f",rim:"#ffd5a6",tint:"#fff0e0",lightCore:"#ffc77d"},{id:"aurora",name:"\u6781\u5149",lights:["#ffd2e8","#bdf1ef","#d8c9ff"],ornaments:["#ffb7dc","#a9e6e0","#d8c7ff","#ffe2bf"],key:"#ffe5ed",fill:"#a78bff",rim:"#7ee7df",tint:"#f2eaff",lightCore:"#bfe9ff"}]),d1=[{t:.48,angle:.25},{t:.79,angle:1.24},{t:.22,angle:2.26},{t:.7,angle:3.12},{t:.44,angle:4.02},{t:.73,angle:5.14},{t:.36,angle:6}],f1=[{angle:.88,radius:2.47,w:.64,h:.54,d:.64,color:"#ff88b2",lid:"#ff9fc2"},{angle:2.26,radius:2.47,w:.58,h:.7,d:.58,color:"#7e214a",lid:"#9c2f5c"},{angle:5.07,radius:2.55,w:.6,h:.46,d:.6,color:"#ffe3d7",lid:"#fff0e7"}];function p1(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function yd(n){return Jr.baseRadius*Math.pow(Math.max(0,1-n),.9)+.025}function m1(n,e,t=1){let i=Math.min(n,.985),s=yd(i)*t,o=(yd(Math.min(.995,i+.002))*t-s)/.002/Jr.height;return new I(Math.cos(e),-o*.8,Math.sin(e)).normalize()}function Os(n,e,t=0,i=1){let s=yd(n)*i,r=m1(n,e,i),a=new I(Math.cos(e)*s,Jr.baseY+n*Jr.height,Math.sin(e)*s);return a.addScaledVector(r,t),{position:a,normal:r,angle:e,t:n}}function wi(n){return new Ae(n)}function Lm(n=128,e=[]){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d"),s=i.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);for(let[a,o]of e)s.addColorStop(a,o);i.fillStyle=s,i.fillRect(0,0,n,n);let r=new Rs(t);return r.colorSpace=ti,r.needsUpdate=!0,r}function g1(){return Lm(256,[[0,"rgba(0,0,0,0.88)"],[.35,"rgba(0,0,0,0.55)"],[.68,"rgba(0,0,0,0.16)"],[1,"rgba(0,0,0,0)"]])}function _1(n=.38,e=.165){let t=new ss;for(let i=0;i<10;i+=1){let s=i%2===0?n:e,r=i/10*xn-Math.PI/2,a=Math.cos(r)*s,o=Math.sin(r)*s;i===0?t.moveTo(a,o):t.lineTo(a,o)}return t.closePath(),t}var dh=class{constructor({canvas:e,quality:t="high",reducedMotion:i=!1}){this.canvas=e,this.qualityName=t,this.quality=Lo[t]||Lo.high,this.reducedMotion=i,this.width=1,this.height=1,this.time=0,this.hoverId=null,this.paletteIndex=0,this.heroItems=new Map,this.hitList=[],this.gen=p1(12252026),this.tmpVec=new I,this._starWorld=new I,this._facingWorld=new I,this.raycaster=new lo,this.ndc=new Q,this._paletteTint=new Ae("#ffffff"),this._paletteTintTarget=new Ae("#ffffff"),this._stormUntil=-1,this._storm=0,this._danceUntil=-1,this._crownFlash=0,this._envelopeVisible=!1,this._envelopeScale=0,this._qualityDirty=!1,this.glowTexture=Lm(128,[[0,"rgba(255,255,255,1)"],[.16,"rgba(255,255,255,0.82)"],[.45,"rgba(255,255,255,0.24)"],[1,"rgba(255,255,255,0)"]]),this.shadowTexture=g1(),this._initRenderer(),this._initScene(),this._build(),this.setQuality(this.qualityName)}_initRenderer(){this.renderer=new ih({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor(1640982,1),this.renderer.outputColorSpace=ti,this.renderer.toneMapping=Ds,this.renderer.toneMappingExposure=.84}_initScene(){this.scene=new Ts,this.scene.background=new Ae("#190a16"),this.scene.fog=new La("#1b0918",.025),this.camera=new hi(34,1,.1,80),this.camera.position.set(0,3.65,11.8);let e=new Gr(this.renderer),t=new uh;this.envMap=e.fromScene(t,.04).texture,this.scene.environment=this.envMap,this.scene.environmentIntensity=.62,t.dispose?.(),e.dispose(),this.hemi=new no("#ffd0df","#260b1c",.3),this.scene.add(this.hemi),this.keyLight=new Fr("#ffe4d5",1),this.keyLight.position.set(4.2,7.2,7.5),this.scene.add(this.keyLight),this.rimLight=new Fr("#ff8cb6",.62),this.rimLight.position.set(-4.4,3.6,-5.4),this.scene.add(this.rimLight),this.fillLight=new Un("#ff4f91",8,9,2),this.fillLight.position.set(-.4,2.65,.6),this.scene.add(this.fillLight),this.starLight=new Un("#ffc586",3.2,4.2,2),this.starLight.position.set(0,Jr.starY-.1,0),this.scene.add(this.starLight),this.floorLight=new Un("#ff86b3",1.3,8,2),this.floorLight.position.set(2.8,1,3.1),this.scene.add(this.floorLight),this.composer=new lh(this.renderer),this.renderPass=new ch(this.scene,this.camera),this.bloomPass=new Xr(new Q(1,1),.155,.51,1.05),this.outputPass=new hh,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.outputPass)}_build(){this.world=new Rt,this.scene.add(this.world),this.treeGroup=new Rt,this.world.add(this.treeGroup),this.progress=0,this.winter=Pm(this),this.petals=Rm(this),this.silk=Im(this),this._createFairyLights(),this._createFillerBaubles(),this._createHeroObjects();let e=this.stand=new Rt;this.world.add(e);let t=new be(new Zi(.85,.68,.84,96),new Wt({color:6889535,roughness:.69}));t.position.y=.42,e.add(t);for(let s of[.035,.095,.44,.48]){let r=new be(new Mi(.685+s*.202,.016,8,96),this.gilt);r.position.y=s,r.rotation.x=Math.PI/2,e.add(r)}let i=new be(new yi(5.7,5.7),new un({map:this.shadowTexture,transparent:!0,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.004,e.add(i)}_createFairyLights(){let e=this.gen,t=[{phase:.4,turns:2.6,count:88,direction:1},{phase:2.8,turns:3.2,count:86,direction:-1},{phase:5,turns:2.2,count:72,direction:1}],i=[];for(let f of t)for(let g=0;g<f.count;g+=1){let _=g/(f.count-1),p=.055+_*.885,m=f.phase+f.direction*f.turns*xn*_+(e()-.5)*.16,v=Os(p,m,.16+e()*.1,1.1);i.push({position:v.position,size:.055+e()*.085,phase:e(),seed:e(),palette:Math.floor(e()*3)})}let s=new Float32Array(i.length*3),r=new Float32Array(i.length*3),a=new Float32Array(i.length),o=new Float32Array(i.length),c=new Float32Array(i.length);this.fiberPaletteIndices=new Uint8Array(i.length);let l=Zr[0].lights;i.forEach((f,g)=>{s[g*3]=f.position.x,s[g*3+1]=f.position.y,s[g*3+2]=f.position.z;let _=wi(l[f.palette]);r[g*3]=_.r,r[g*3+1]=_.g,r[g*3+2]=_.b,a[g]=f.size,o[g]=f.phase,c[g]=f.seed,this.fiberPaletteIndices[g]=f.palette});let h=new mt;h.setAttribute("position",new Vt(s,3)),h.setAttribute("color",new Vt(r,3)),h.setAttribute("aSize",new Vt(a,1)),h.setAttribute("aPhase",new Vt(o,1)),h.setAttribute("aSeed",new Vt(c,1));let d=new gt({uniforms:{uTime:{value:0},uPointScale:{value:1e3},uDensity:{value:1}},vertexShader:`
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
          gl_FragColor = vec4(vColor * (1.72 + vTwinkle * 1.93), a * 0.95);
        }
      `,transparent:!0,depthWrite:!1,vertexColors:!0,blending:Ji}),u=new ns(h,d);u.frustumCulled=!1,u.renderOrder=4,this.treeGroup.add(u),this.fairyLights=u,this.fairyMaterial=d}_createFillerBaubles(){let e=this.gen,t=Zr[0].ornaments,i=34,s=new Bi(1,22,16),r=new ki({roughness:.16,metalness:.18,clearcoat:.85,clearcoatRoughness:.1,sheen:.6,sheenRoughness:.3,sheenColor:wi("#ffe1ec"),envMapIntensity:1}),a=new ts(s,r,i);a.frustumCulled=!1;let o=new Ut;this.fillerOrnaments=[];for(let u=0;u<i;u+=1){let f=.1+e()*.8,g=e()*xn,_=.29+e()*.11,p=Os(f,g,_),m=.05+e()*.06;o.position.copy(p.position),o.scale.setScalar(m),o.updateMatrix(),a.setMatrixAt(u,o.matrix),a.setColorAt(u,wi(t[Math.floor(e()*t.length)])),this.fillerOrnaments.push({palette:Math.floor(e()*t.length),color:t[0]})}a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),this.treeGroup.add(a),this.fillerMesh=a;let c=26,l=new Bi(1,18,12),h=new Wt({color:"#edc07d",metalness:1,roughness:.2,envMapIntensity:1.6}),d=new ts(l,h,c);d.frustumCulled=!1;for(let u=0;u<c;u+=1){let f=.11+e()*.8,g=e()*xn,_=Os(f,g,.33+e()*.11);o.position.copy(_.position),o.scale.setScalar(.028+e()*.032),o.updateMatrix(),d.setMatrixAt(u,o.matrix)}d.instanceMatrix.needsUpdate=!0,this.goldMesh=d,this.treeGroup.add(d)}_addHero(e,t,{parent:i=this.treeGroup,hitRadius:s=.3,glowScale:r=.9,glowColor:a="#ff7fae",glowOpacity:o=.4,label:c="",kind:l="ornament",bob:h=!0,visible:d=!0,baseScale:u=1}={}){i.add(t);let f=new be(new Bi(s,14,10),new un({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}));t.add(f);let g=new Er({map:this.glowTexture,color:a,transparent:!0,opacity:o,blending:Ji,depthWrite:!1,depthTest:!0}),_=new Ua(g);_.scale.setScalar(r),_.renderOrder=2,t.add(_),t.visible=d;let p={id:e,group:t,hit:f,glow:_,label:c,kind:l,bob:h,visible:d,baseScale:u,baseGlowOpacity:o,baseGlowColor:new Ae(a),hover:0,phase:this.gen()*xn,basePosition:t.position.clone(),baseRotation:t.rotation.clone(),appear:d?1:0,found:!1};return this.heroItems.set(e,p),this.hitList.push(f),f.userData.hotspotId=e,p}_createHeroObjects(){this.gilt=new Wt({color:"#ffbe5c",metalness:.86,roughness:.19,envMapIntensity:2.6,emissive:"#8a4108",emissiveIntensity:.12,side:Xt}),this._createHeroStar(),d1.forEach((e,t)=>this._createHeroBall(t,e)),this._createHeroHeart(),this._createHeroGlobe(),this._createHeroLightBall(),f1.forEach((e,t)=>this._createHeroGift(t,e)),this._createHeroBell(),this._createHeroEnvelope()}_foil(e,t,i=!1){let s=document.createElement("canvas");s.width=1024,s.height=512;let r=s.getContext("2d");r.fillStyle=t,r.fillRect(0,0,1024,512),r.fillStyle=r.strokeStyle="#ffcd7b",r.lineWidth=5;function a(d,u,f){r.beginPath();for(let g=0;g<8;g++){let _=g*Math.PI/4,p=g%2?f*.24:f;r.lineTo(d+Math.cos(_)*p,u+Math.sin(_)*p)}r.fill()}if(i){for(let d of[100,111,401,412])r.fillRect(0,d,1024,5);for(let d of[125,387])for(let u=0;u<1024;u+=128)r.beginPath(),r.arc(u+64,d,64,d<256?0:Math.PI,d<256?Math.PI:xn),r.stroke(),a(u,d<256?180:332,25);for(let d=64;d<1024;d+=128)a(d,256,58),a(d-64,256,12)}else for(let d=32;d<512;d+=64)for(let u=d%128+32;u<=1024;u+=128)a(u,d,14);let o=document.createElement("canvas");o.width=1024,o.height=512;let c=o.getContext("2d"),l=r.getImageData(0,0,1024,512),h=parseInt(t.slice(1),16);for(let d=0;d<l.data.length;d+=4){let u=Math.abs(l.data[d+2]-(h&255))>10;l.data[d]=u?240:24,l.data[d+1]=u?88:255,l.data[d+2]=u?255:i?108:12}c.putImageData(l,0,0),e.color.set("#ffffff"),e.map=new Rs(s),e.map.colorSpace=ti,e.metalnessMap=e.roughnessMap=new Rs(o),e.bumpMap=e.metalnessMap,e.bumpScale=7e-4,e.metalness=.86,e.roughness=i?.22:.56}_thread(e){let{x:t,z:i}=e.position,s=new I(-t,0,-i).normalize(),r=new Cs([new I(0,.18,0),new I(0,.34,0),s.clone().multiplyScalar(.24).setY(.43),s.multiplyScalar(.75).setY(.47)]);e.add(new be(new Lr(r,12,.005,6),this.gilt))}_createHeroStar(){let e=new Rt;e.position.set(0,Jr.starY,0);let t=new Rt;e.add(t);let i=[],s=[],r=(g,_,p)=>{let m=Math.PI/2+g*xn/10,v=(g%2?.154:.365)*_;return[v*Math.cos(m),v*Math.sin(m),p]},a=[[1,0],[.965,.023],[.89,.016],[.865,.029],[.84,.026],[.38,.113],[.36,.122],[0,.177]];for(let g of[1,-1])for(let _=0;_<10;_++)for(let p=1;p<a.length;p++){let m=(x,M)=>r(x,a[M][0],g*a[M][1]),v=m(_,p-1),b=m(_+1,p-1),y=m(_+1,p),E=m(_,p);i.push(...v,...b,...y,...v,...y,...E);let T=new Ae(p%2?_%2?"#ffb542":"#ffdf8d":"#b2631e");for(let x=0;x<6;x++)s.push(...T.toArray())}let o=new mt;o.setAttribute("position",new qe(i,3)),o.setAttribute("color",new qe(s,3)),o.computeVertexNormals();let c=this.gilt.clone();c.vertexColors=!0,c.color.set("#ffffff"),c.emissive.set("#9c500b");let l=new be(o,c);t.add(l);let h=new be(new Zi(.014,.042,.3,12),this.gilt);h.position.y=-.28,e.add(h);let d=new be(new Mi(.061,.008,8,36),this.gilt);d.position.z=.16;let u=new be(new Ir(.057),new Wt({color:"#db164d",metalness:.47,roughness:.11}));u.position.z=.173,l.add(d,u);let f=this._addHero("star",e,{hitRadius:.46,glowScale:1.4,glowColor:"#ffc78e",glowOpacity:.23,label:"\u8BB8\u613F\u661F",kind:"star",bob:!1,baseScale:1});f.mesh=l,f.starGroup=t,f.material=c,f.halo=d,f.halo2=u}_createHeroBall(e,{t,angle:i}){let s=new Rt,r=Os(t,i,.52);s.position.copy(r.position);let a=new Bi(.17,32,24),o=new ki({color:"#ffe0e9",roughness:.11,metalness:.05,clearcoat:1,clearcoatRoughness:.06,sheen:1,sheenRoughness:.28,sheenColor:wi("#ffd5e3"),emissive:wi("#ff4a87"),emissiveIntensity:.22,iridescence:.45,envMapIntensity:1.45});this._foil(o,["#97133e","#ffb7c3","#a2194a","#543262","#972338","#ffadbe"][e%6],!0),this._thread(s);let c=new be(a,o);s.add(c);let l=new Wt({color:"#e8b76e",metalness:1,roughness:.22,envMapIntensity:1.5}),h=new be(new Zi(.035,.052,.055,18),l);h.position.y=.197,s.add(h);let d=new be(new Mi(.026,.008,8,22),l);d.position.y=.238,s.add(d);let u=this._addHero(`ball-${e}`,s,{hitRadius:.27,glowScale:.96,glowColor:"#ff88b7",glowOpacity:.3,label:`\u8BB8\u613F\u7403 ${e+1}`,kind:"ball",bob:!0});u.mesh=c,u.material=o,u.index=e}_createHeroHeart(){let e=new Rt,t=Os(.3,.9,.56);e.position.copy(t.position);let i=new Rt;i.quaternion.setFromUnitVectors(new I(0,0,1),t.normal),e.add(i);let s=new ki({color:"#ff6f9f",roughness:.12,metalness:.12,clearcoat:1,clearcoatRoughness:.06,emissive:wi("#a50f43"),emissiveIntensity:.45,sheen:.8,sheenColor:wi("#ffd3e2"),envMapIntensity:1.6});this._thread(e);let r=[],a=[],o=24,c=64;for(let _=0;_<=o;_++){let p=Math.PI*_/o;for(let m=0;m<c;m++){let v=m*xn/c,b=16*Math.sin(v)**3,y=13*Math.cos(v)-5*Math.cos(2*v)-2*Math.cos(3*v)-Math.cos(4*v)+2;if(r.push(b*Math.sin(p)*.014,y*Math.sin(p)*.014,Math.cos(p)*.135),_){let E=_*c+m,T=_*c+(m+1)%c;a.push(E,T,T-c,E,T-c,E-c)}}}let l=new mt;l.setAttribute("position",new qe(r,3)),l.setIndex(a),l.computeVertexNormals(),s.side=Xt,s.color.set("#c60b41"),s.metalness=.4;let h=new be(l,s);i.add(h);let d=[];for(let _=0;_<c;_++)d.push(new I().fromArray(r,3*(c*o/2+_)));i.add(new be(new Lr(new Cs(d,!0),80,.011,8,!0),this.gilt));let u=new Wt({color:"#edc07a",metalness:1,roughness:.22,envMapIntensity:1.5}),f=new be(new Mi(.026,.008,8,22),u);f.position.y=.235,i.add(f);let g=this._addHero("heart",e,{hitRadius:.27,glowScale:.95,glowColor:"#ff5f98",glowOpacity:.28,label:"\u5FC3\u5F62\u6302\u9970",kind:"heart",bob:!0});g.mesh=h,g.material=s}_createHeroGlobe(){let e=new Rt,t=Os(.52,2.6,.56);e.position.copy(t.position),this._thread(e);let i=new be(new Bi(.18,32,24),new ki({color:"#fff0f5",roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.3,depthWrite:!1,envMapIntensity:2.2}));e.add(i);let s=new Wt({color:"#e8b772",metalness:1,roughness:.25,envMapIntensity:1.4}),r=new be(new Zi(.12,.17,.085,28),s);r.position.y=-.175,e.add(r);let a=new be(new Mi(.115,.012,10,32),s);a.rotation.x=Math.PI/2,a.position.y=-.132,e.add(a);let o=new be(new za(.055,.18,12),new ki({color:"#ff9fc0",roughness:.35,metalness:.05,clearcoat:.8,emissive:wi("#8f234c"),emissiveIntensity:.35}));o.position.y=-.01,e.add(o);for(let m=1;m<=2;m++){let v=o.clone();v.scale.setScalar(1+m*.25),v.scale.y=.6,v.position.y=-.028*m,e.add(v)}let c=new be(new Bi(.12,24,12),new Wt({color:"#fff1f3"}));c.scale.y=.32,c.position.y=-.13,e.add(c);let l=new be(new Ir(.026),this.gilt);l.position.y=.088,e.add(l);let h=new mt,d=[];for(let m=0;m<26;m+=1){let v=this.gen()*xn,b=Math.acos(2*this.gen()-1),y=.05+this.gen()*.1;d.push(Math.sin(b)*Math.cos(v)*y,Math.cos(b)*y*.9+.02,Math.sin(b)*Math.sin(v)*y)}h.setAttribute("position",new qe(d,3));let u=new Rr({color:"#fff6f8",size:.018,map:this.glowTexture,transparent:!0,depthWrite:!1,blending:Ji,opacity:.9}),f=new ns(h,u);e.add(f);let g=new be(new Bi(.032,16,12),s);g.position.y=.19,e.add(g);let _=new be(new Mi(.026,.008,8,22),s);_.position.y=.23,e.add(_);let p=this._addHero("globe",e,{hitRadius:.3,glowScale:1,glowColor:"#ff9dc2",glowOpacity:.25,label:"\u96EA\u666F\u7403\u6302\u9970",kind:"globe",bob:!0});p.mesh=i,p.snow=f}_createHeroLightBall(){let e=new Rt,t=Os(.8,1.95,.54);e.position.copy(t.position);let i=new Wt({color:"#ffe5c8",roughness:.18,metalness:.1,emissive:wi("#ffc177"),emissiveIntensity:1.15,envMapIntensity:1.4});this._thread(e);let s=new be(new ja(.145,2),i);e.add(s);let r=new Wt({color:"#edc07a",metalness:1,roughness:.2,envMapIntensity:1.4}),a=new be(new Mi(.2,.009,8,44),r);a.rotation.set(1.2,.2,.4),e.add(a);let o=new be(new Mi(.25,.006,8,44),r);o.rotation.set(.3,1.1,.1),e.add(o);let c=new be(new Zi(.03,.045,.05,16),r);c.position.y=.16,e.add(c);let l=this._addHero("light",e,{hitRadius:.3,glowScale:1.15,glowColor:"#ffd39c",glowOpacity:.38,label:"\u706F\u7403\u6302\u9970",kind:"light",bob:!0});l.mesh=s,l.material=i,l.ringA=a,l.ringB=o}_createHeroGift(e,t){let i=new Rt,s=Math.cos(t.angle)*t.radius,r=Math.sin(t.angle)*t.radius;i.position.set(s,t.h/2,r),i.rotation.y=Math.PI/2-t.angle+(e-1)*.24;let a=new ki({color:t.color,roughness:.33,metalness:.1,clearcoat:.85,clearcoatRoughness:.18,sheen:.7,sheenRoughness:.35,sheenColor:wi("#ffe3ec"),envMapIntensity:1.15});a.clearcoat=.16,a.sheen=.12,a.envMapIntensity=.42,a.roughness=.63;let o=a.clone();this._foil(a,t.color),o.color.set(t.lid);let c=new be(new _n(t.w,t.h,t.d,3,.016),a),l=c.geometry.attributes.position,h=[];for(let x=0;x<l.count;x++){let M=l.getY(x)/t.h+.5,C=.86-.34*Math.exp(-M*9)-.55*Math.exp((M-1)*16);h.push(C,C,C)}c.geometry.setAttribute("color",new qe(h,3)),a.vertexColors=!0,i.add(c);let d=new Rt;d.position.y=t.h/2+.022;let u=new be(new _n(t.w+.035,.085,t.d+.035,3,.012),o);d.add(u);let f=this.gilt.clone();f.color.set(["#ffcc75","#ffc980","#bf204f"][e]),f.metalness=.77,f.side=Xt,f.roughness=.28;let{w:g,d:_,h:p}=t;for(let x of[!1,!0]){let M=x?.044:.008,C=x?.094:p;(x?d:i).add(new be(new _n(g+M,C,.092,2,.01),f),new be(new _n(.092,C+.003,_+M,2,.01),f))}let m=new be(new _n(g+.036,.009,_+.036,2,.004),this.gilt);m.position.y=-.028,d.add(m);let v=new Rt;v.rotation.y=.25,d.add(v);for(let x of[-1,1]){let M=new yi(1,1,40,6),C=M.attributes.position;for(let D=0;D<C.count;D++){let O=(C.getX(D)+.5)*xn,P=C.getY(D),k=.5-.5*Math.cos(O);C.setXYZ(D,x*(.22*k+P*P*.018),.084+.063*k+.053*Math.sin(O)+P*P*.03,P*(.045+.092*k)+.024*Math.sin(O))}M.computeVertexNormals(),v.add(new be(M,f));let A=new yi(1,1,16,4),L=A.attributes.position;for(let D=0;D<L.count;D++){let O=L.getY(D),P=L.getX(D)+.5,k=P*(.24+.09*Math.abs(O));L.setXYZ(D,x*(.57*k+O*.075),.058+.018*Math.sin(6*P)+.023*P+O*O*.026,.8*k-O*.048)}A.computeVertexNormals(),v.add(new be(A,f))}let b=new be(new _n(.083,.085,.103,3,.026),f);b.position.y=.098,v.add(b),i.add(d);let y=new be(new yi(t.w*3.35,t.d*3.35),new un({map:this.shadowTexture,transparent:!0,opacity:.92,depthWrite:!1,toneMapped:!1}));y.rotation.x=-Math.PI/2,y.position.y=-p/2+.011,y.renderOrder=-3;let E=y.clone();E.scale.setScalar(.68),i.add(E),i.add(y);let T=this._addHero(`gift-${e}`,i,{parent:this.world,hitRadius:Math.max(t.w,t.h,t.d)*.65,glowScale:Math.max(t.w,t.h)*2.15,glowColor:e===1?"#ffcf9e":"#ff8eb7",glowOpacity:.06,label:`\u793C\u7269\u76D2 ${e+1}`,kind:"gift",bob:!1});T.lidGroup=d,T.lidBaseY=d.position.y,T.open=0,T.openTarget=0,T.index=e}_createHeroBell(){let i=new Rt;i.position.set(Math.cos(4.74)*2.32,1.02,Math.sin(4.74)*2.32);let s=this.gilt.clone();s.roughness=.14,s.envMapIntensity=3.2;let r=[[.178,-.116],[.198,-.12],[.205,-.11],[.205,-.099],[.18,-.081],[.154,-.04],[.14,.01],[.128,.119],[.119,.148],[.101,.171],[.073,.191],[.04,.201],[0,.205]].map(([h,d])=>new Q(h,d)),a=new be(new Qa(r,64),s);a.rotation.z=.21,i.add(a);for(let[h,d]of[[.203,-.109],[.17,-.068],[.151,-.022],[.134,.097]]){let u=new be(new Mi(h,.006,8,56),this.gilt);u.position.y=d,u.rotation.x=Math.PI/2,a.add(u)}let o=new be(new Bi(.053,24,16),s);o.position.y=-.131,a.add(o);let c=new be(new Mi(.035,.011,8,24),s);c.position.y=.228,a.add(c),this._thread(i);let l=this._addHero("bell",i,{parent:this.world,hitRadius:.32,glowScale:1.2,glowColor:"#ffd098",glowOpacity:.28,label:"\u6811\u540E\u7684\u94C3\u94DB",kind:"bell",bob:!1});l.mesh=a,l.material=s}_createHeroEnvelope(){let i=new Rt;i.position.set(Math.cos(1.74)*2.68,.86,Math.sin(1.74)*2.68),i.rotation.y=Math.PI/2-1.74;let s=new ki({color:"#fff2e6",roughness:.72,metalness:0,clearcoat:.15,clearcoatRoughness:.6,sheen:.5,sheenColor:wi("#ffe2da")}),r=new be(new _n(.58,.38,.045,4,.022),s);i.add(r);let a=new ss;a.moveTo(-.29,.19),a.lineTo(.29,.19),a.lineTo(0,-.035),a.closePath();let o=new be(new eo(a,12),new ki({color:"#ffd8dd",roughness:.7,metalness:0,clearcoat:.15,sheen:.5,side:Xt}));o.position.z=.027,i.add(o);let c=new Wt({color:"#a92e51",metalness:.35,roughness:.32,emissive:wi("#6b0f2b"),emissiveIntensity:.35}),l=new be(new Zi(.072,.075,.022,28),c);l.rotation.x=Math.PI/2,l.position.set(0,-.075,.048),i.add(l);let h=new be(new $a(_1(.038,.017),{depth:.01,bevelEnabled:!1,curveSegments:4}),new Wt({color:"#f1cb89",metalness:1,roughness:.25}));h.position.set(0,-.075,.062),i.add(h);let d=this._addHero("envelope",i,{parent:this.world,hitRadius:.42,glowScale:1.5,glowColor:"#ffe2be",glowOpacity:.3,label:"\u6811\u4E0B\u7684\u4E00\u5C01\u4FE1",kind:"envelope",bob:!0,visible:!1});d.baseScale=0,d.mesh=r}setQuality(e){let t=Lo[e]||Lo.high;this.qualityName=Lo[e]?e:"high",this.quality=t;let i=Math.min(window.devicePixelRatio||1,t.dpr);this.dpr=i,this.renderer&&(this.renderer.setPixelRatio(i),this.composer.setPixelRatio(i)),this.bloomPass&&(this.bloomPass.enabled=t.bloom&&!this.reducedMotion),this.fairyMaterial&&(this.fairyMaterial.uniforms.uDensity.value=t.density),this.width>1&&this.resize(this.width,this.height)}setReducedMotion(e){this.reducedMotion=!!e,this.bloomPass.enabled=this.quality.bloom&&!this.reducedMotion}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t),this.camera.aspect=this.width/this.height;let i=pn.clamp(this.camera.aspect*1.39,.62,1);this.world.scale.set(i,1,i),this.camera.updateProjectionMatrix(),this.renderer.setSize(this.width,this.height,!1),this.composer.setSize(this.width,this.height);let r=this.renderer.getDrawingBufferSize(new Q).y/(2*Math.tan(pn.degToRad(this.camera.fov)/2));this.fairyMaterial&&(this.fairyMaterial.uniforms.uPointScale.value=r)}setHover(e){this.hoverId!==e&&(this.hoverId=e)}_isFacingCamera(e){if(e.kind==="star")return!0;e.group.getWorldPosition(this._facingWorld);let t=this._facingWorld.x,i=this._facingWorld.z,s=this.camera.position.x-t,r=this.camera.position.z-i,a=Math.hypot(t,i)*Math.hypot(s,r);return a<1e-6?!0:(t*s+i*r)/a>-.03}pickAt(e,t,i=window.innerWidth,s=window.innerHeight){this.ndc.set(e/i*2-1,-(t/s*2-1)),this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(this.ndc,this.camera);let r=null,a=1/0;for(let o of this.heroItems.values()){if(!o.visible||!this._isFacingCamera(o))continue;o.group.updateWorldMatrix(!0,!1);let c=this.raycaster.intersectObject(o.hit,!1);c.length&&c[0].distance<a&&(a=c[0].distance,r=o.id)}return r}getScreenPoint(e){let t=this.heroItems.get(e);if(!t||!t.visible)return null;t.group.getWorldPosition(this.tmpVec);let i=this.tmpVec;i.project(this.camera);let s=(i.x*.5+.5)*this.width,r=(-i.y*.5+.5)*this.height,a=s>-20&&s<this.width+20&&r>-20&&r<this.height+20;return{x:s,y:r,z:i.z,visible:i.z>-1&&i.z<1&&a&&this._isFacingCamera(t)}}getPickableMeta(){return Array.from(this.heroItems.values()).map(e=>({id:e.id,label:e.label,kind:e.kind,visible:e.visible}))}setVisible(e,t){let i=this.heroItems.get(e);i&&(i.visible=!!t,i.group.visible=i.visible,i.kind==="envelope"&&(this._envelopeVisible=i.visible,t||(i.baseScale=0,i.appear=0)))}setBallFound(e,t){let i=this.heroItems.get(`ball-${e}`);i&&(i.found=!!t,i.material.emissive.set(t?"#ffb85e":"#ff4a87"),i.material.emissiveIntensity=t?.65:.22,i.glow.material.color.set(t?"#ffcb88":"#ff88b7"),i.baseGlowOpacity=t?.5:.34)}setGiftOpen(e,t){let i=this.heroItems.get(`gift-${e}`);i&&(i.openTarget=t?1:0)}setEnvelopeVisible(e){if(this.setVisible("envelope",e),e){let t=this.heroItems.get("envelope");t.baseScale=1,t.appear=0}}resetVisuals(){for(let e=0;e<7;e+=1)this.setBallFound(e,!1);for(let e=0;e<3;e+=1)this.setGiftOpen(e,!1);this.setEnvelopeVisible(!1),this.setPalette(0),this._stormUntil=-1,this._storm=0,this._danceUntil=-1,this._crownFlash=0}setPalette(e){let t=(e%Zr.length+Zr.length)%Zr.length;this.paletteIndex=t;let i=Zr[t];if(this._paletteTintTarget.set(i.tint),this.fairyLights){let r=this.fairyLights.geometry.getAttribute("color");for(let a=0;a<r.count;a+=1){let o=wi(i.lights[this.fiberPaletteIndices[a]]);r.setXYZ(a,o.r,o.g,o.b)}r.needsUpdate=!0}if(this.fillerMesh){for(let r=0;r<this.fillerOrnaments.length;r+=1){let a=this.fillerOrnaments[r].palette;this.fillerMesh.setColorAt(r,wi(i.ornaments[a%i.ornaments.length]))}this.fillerMesh.instanceColor&&(this.fillerMesh.instanceColor.needsUpdate=!0)}this.keyLight.color.set(i.key),this.fillLight.color.set(i.fill),this.rimLight.color.set(i.rim),this.starLight.color.set(i.lightCore);let s=this.heroItems.get("light");s&&(s.material.emissive.set(i.lightCore),s.material.color.set(i.lightCore),s.glow.material.color.set(i.lightCore))}triggerSnowstorm(){this._stormUntil=this.time+3.8}triggerDance(e=6){this._danceUntil=this.time+e}triggerCrownFlash(){this._crownFlash=1}setGoldSnow(e){this._goldSnow=!!e}get pickableIds(){return Array.from(this.heroItems.keys())}update(e,t){this.time=t;let i=this.time,s=this.quality,r=this.progress;this._storm+=((i<this._stormUntil?1:0)-this._storm)*(1-Math.exp(-e*2)),this.winter(i,r),this.petals(i,r),this.stand.scale.setScalar(Math.max(1e-4,pn.smoothstep(r,.26,.54))),this.silk(i,r),this.fairyLights.visible=r>.53,this.fillerMesh.visible=this.goldMesh.visible=r>.74,this.fairyMaterial&&(this.fairyMaterial.uniforms.uTime.value=i,this.fairyMaterial.uniforms.uDensity.value=s.density,this.fairyMaterial.uniforms.uPointScale.value=this._pointScale||this.fairyMaterial.uniforms.uPointScale.value);let a=i<this._danceUntil,o=this.reducedMotion?0:a?.034:.006;this.treeGroup.rotation.z=Math.sin(i*(a?4.2:.55))*o,this.treeGroup.rotation.x=Math.sin(i*(a?3.3:.37)+.8)*o*.55,this.treeGroup.rotation.y=Math.sin(i*.24)*(this.reducedMotion?0:.008),this.treeGroup.position.y=Math.abs(Math.sin(i*(a?3.1:.42)))*(this.reducedMotion?0:a?.035:.006);let c=1+Math.sin(i*.8)*.06;this.fillLight.intensity=4.5*c,this.starLight.intensity=(3.2+Math.sin(i*1.6)*.45)*(1+this._crownFlash*2.4),this._crownFlash>.001&&(this._crownFlash+=(0-this._crownFlash)*(1-Math.exp(-e*1.35))),this._paletteTint.lerp(this._paletteTintTarget,1-Math.exp(-e*2.4));for(let l of this.heroItems.values()){let h=l.visible,d=h&&this.hoverId===l.id?1:0;l.hover+=(d-l.hover)*(1-Math.exp(-e*10));let u=h?1:0;l.kind==="envelope"&&(u=h?1:0),l.appear+=(u-l.appear)*(1-Math.exp(-e*5.5));let f=l.kind==="envelope"?l.appear:1;l.kind==="envelope"?(l.baseScale=Math.max(1e-4,l.appear),l.group.visible=h&&l.appear>.01):l.baseScale=1;let g=l.bob&&!this.reducedMotion?Math.sin(i*.9+l.phase)*.016:0;l.kind!=="envelope"&&(l.group.position.x=l.basePosition.x,l.group.position.z=l.basePosition.z),l.group.position.y=l.basePosition.y+g+(l.kind==="envelope"?Math.sin(i*.8+l.phase)*.028:0);let _=1+l.hover*.11;l.group.scale.setScalar(Math.max(1e-4,l.baseScale*f*_*pn.smoothstep(r,l.kind==="star"?.84:.54+.05*l.basePosition.y,l.kind==="star"?1:.78+.034*l.basePosition.y)));let p=1/this.world.scale.x;if(l.group.scale.x*=p,l.group.scale.z*=p,l.kind==="gift"){let b=1-.23*(1-this.world.scale.x);l.group.position.x*=b,l.group.position.z*=b,l.group.scale.multiplyScalar(b),l.group.position.y=l.basePosition.y*l.group.scale.y,l.open+=(l.openTarget-l.open)*(1-Math.exp(-e*7)),l.lidGroup.position.y=l.lidBaseY+l.open*.26+Math.sin(l.open*Math.PI)*.07,l.lidGroup.rotation.z=-l.open*.45,l.lidGroup.rotation.x=l.open*.12,l.group.rotation.y=l.baseRotation.y+l.open*.06}let m=.84+.16*Math.sin(i*1.55+l.phase),v=l.found?1.12:1;if(l.glow.material.opacity=l.baseGlowOpacity*m*v*f*(.72+l.hover*.52),l.kind==="star"){l.starGroup.getWorldPosition(this._starWorld);let b=Math.atan2(this.camera.position.x-this._starWorld.x,this.camera.position.z-this._starWorld.z);l.starGroup.rotation.y=b-this.treeGroup.rotation.y+Math.sin(i*.5)*.08,l.mesh.rotation.z=Math.sin(i*.55)*.025,l.halo.rotation.z=i*.16,l.halo2.rotation.z=-i*.11+.4,l.mesh.material.emissiveIntensity=.085+Math.sin(i*1.3)*.032+this._crownFlash*1.5}l.kind==="light"&&(l.mesh.rotation.y=i*.35,l.ringA.rotation.z=i*.4,l.ringB.rotation.x=i*.32),l.kind==="globe"&&l.snow&&(l.snow.rotation.y=i*.12)}this.fairyLights&&(this.fairyLights.rotation.y=Math.sin(i*.15)*.004)}render(e,t){this.update(e,t),this.composer.render(e)}};var Gs=Math.PI*2,Bs=1.24,ks=1.62,zs=.58,Hs=1.4,Do=12,x1=.035,Dm=2.5,v1=.0052,y1=.0034,b1=1.12,Sd=34,Nm=.9,wd=.1,Td=10,Vm=10,Wm=100,Xm=Gs/Do,M1=.1,S1=1/60,w1=10,Fm=5e-4,bd=.14,T1=.85,Md=.15,Um=5.2,Om=7.5,Bm=5.5,km=1.4,E1=.04,A1=.025,zm=.003,Hm=.02,R1=.14,C1=7.5,P1=.002,I1=2,L1=60;function It(n,e,t){return n<e?e:n>t?t:n}function Gm(n,e=Sd){let t,i=e;if(n&&typeof n=="object"){let l=n;Number.isFinite(l.width)&&l.width>0&&Number.isFinite(l.height)&&l.height>0?t=l.width/l.height:t=l.aspect,l.fovDeg!==void 0&&(i=l.fovDeg)}else t=n;let s=It(Number.isFinite(t)&&t>0?t:1,wd,Td),r=It(Number.isFinite(i)?i:Sd,Vm,Wm),a=Math.tan(r*Math.PI/360),o=us.radiusY/a,c=us.radiusX*It(s*1.39,.62,1)/(a*s);return Math.max(o,c)*b1}function D1(n){if(!Number.isFinite(n))return-1;let e=(n%Gs+Gs)%Gs,t=Math.floor(e/Xm);return t>=Do?Do-1:t}function N1(n){let e=n%Gs;return e>Math.PI?e-=Gs:e<-Math.PI&&(e+=Gs),e}function F1(n){return n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2}function vt(n){return typeof n=="number"&&Number.isFinite(n)}function U1(){return typeof performance<"u"&&typeof performance.now=="function"?performance.now()/1e3:Date.now()/1e3}var fh=class{constructor(e,t={}){let i=t||{},{width:s,height:r,reducedMotion:a=!1,autoRotate:o=!0,onCircle:c=null,initialTheta:l=.16,initialPhi:h=1.46,fovDeg:d}=i;this.camera=e||null,this.target={x:0,y:us.targetY,z:0};let u=vt(this.camera?.fov)?this.camera.fov:Sd,f=d!==void 0,g=It(f&&vt(d)?d:u,Vm,Wm);this.fovDeg=g,this.camera&&f&&this.camera.fov!==g&&(this.camera.fov=g,typeof this.camera.updateProjectionMatrix=="function"&&this.camera.updateProjectionMatrix());let _=vt(s)&&s>0?s:0,p=vt(r)&&r>0?r:0,m;_>0&&p>0?m=_/p:vt(this.camera?.aspect)&&this.camera.aspect>0?(m=this.camera.aspect,_=m,p=1):(m=1,_=1,p=1),this.width=_,this.height=p,this.aspect=It(m,wd,Td),this.initialTheta=vt(l)?l:.16,this.initialPhi=It(vt(h)?h:1.46,Bs,ks),this.theta=this.initialTheta,this.phi=this.initialPhi,this.baseDistance=Gm(this.aspect,this.fovDeg),this.zoomFactor=1,this.radius=this.baseDistance,this.targetRadius=this.baseDistance,this.thetaVel=0,this.phiVel=0,this.dragging=!1,this.idleTime=Dm,this.autoRotating=!1,this.reducedMotion=!!a,this.autoRotateEnabled=!!o,this.onCircle=typeof c=="function"?c:()=>{},this.visitedSectors=new Set,this._circleFired=!1,this._circlePending=!1,this._resetActive=!1,this._resetElapsed=0,this._resetDuration=Nm,this._resetStartTheta=this.theta,this._resetTargetTheta=this.theta,this._resetStartPhi=this.phi,this._resetTargetPhi=this.phi,this._resetStartRadius=this.radius,this._shakeAmount=0,this._shakeTime=0,this._dragSamples=[],this._lastNow=NaN,this._applyCamera()}get circleFired(){return this._circleFired}get circleProgress(){return this.visitedSectors.size/Do}resize(e,t){let i=vt(e)&&e>0,s=vt(t)&&t>0;i&&(this.width=e),s&&(this.height=t);let r=this.aspect;i&&s?r=this.width/this.height:i&&this.height>0?r=this.width/this.height:s&&this.width>0&&(r=this.width/this.height),this.aspect=It(r,wd,Td),this.baseDistance=Gm(this.aspect,this.fovDeg),this.zoomFactor=It(this.zoomFactor,zs,Hs);let a=this.baseDistance*zs,o=this.baseDistance*Hs;this.targetRadius=this._resetActive?this.baseDistance:It(this.zoomFactor*this.baseDistance,a,o),vt(this.radius)||(this.radius=this.baseDistance),this.radius=It(this.radius,a,o),this._applyCamera()}beginDrag(e){this._markInteraction(),!this.dragging&&(this._cancelReset(),this.dragging=!0,this.thetaVel=0,this.phiVel=0,this._dragSamples.length=0,this._dragSamples.push({t:this._time(e),theta:this.theta,phi:this.phi}))}dragBy(e,t,i){let s=vt(e)?e:0,r=vt(t)?t:0;if(s===0&&r===0&&!this.dragging&&!this._resetActive)return;let a=this.theta;this._markInteraction(),this._cancelReset(),this.thetaVel=0,this.phiVel=0,this.theta=vt(this.theta)?this.theta-s*v1:this.initialTheta;let o=vt(this.phi)?this.phi-r*y1:this.initialPhi;this.phi=It(o,Bs,ks),this._recordDragSample(this._time(i)),this._markThetaPath(a,this.theta),this._applyCamera(),this._flushCircle()}endDrag(e){let t=this._time(e);this.dragging=!1,this._markInteraction(),this.thetaVel=0,this.phiVel=0;let i=this._dragSamples,s=i.length?i[i.length-1]:null;if(s&&t>=s.t&&t-s.t<=bd){let r=null;for(let a=0;a<i.length;a+=1)if(t-i[a].t<=bd){r=i[a];break}if(r){let a=t-r.t;if(a>=.008){let o=this.reducedMotion?Md:T1,c=It((this.theta-r.theta)/a,-Bm,Bm),l=It((this.phi-r.phi)/a,-km,km);c*=o,l*=o,Math.abs(c)<E1&&(c=0),Math.abs(l)<A1&&(l=0),this.phi<=Bs+1e-4&&l<0&&(l=0),this.phi>=ks-1e-4&&l>0&&(l=0),this.thetaVel=c,this.phiVel=l}}}i.length=0}zoomBy(e){if(!vt(e)||e<=0)return;this._markInteraction(),this._cancelReset(),this.zoomFactor=It(this.zoomFactor*e,zs,Hs);let t=this.baseDistance*zs,i=this.baseDistance*Hs;this.targetRadius=It(this.zoomFactor*this.baseDistance,t,i)}setAutoRotate(e){let t=!!e;this.autoRotateEnabled!==t&&(this.autoRotateEnabled=t,t||(this.autoRotating=!1))}resetCircleExploration(){this.visitedSectors.clear(),this._circleFired=!1,this._circlePending=!1}setReducedMotion(e){let t=!!e;this.reducedMotion!==t&&(this.reducedMotion=t,t&&(this._shakeAmount=0,this._shakeTime=0,this.thetaVel*=Md,this.phiVel*=Md,this.autoRotating=!1))}reset({immediate:e=!1}={}){if(this.dragging=!1,this.thetaVel=0,this.phiVel=0,this._dragSamples.length=0,this._cancelReset(),this._markInteraction(),this._shakeAmount=0,this._shakeTime=0,this.zoomFactor=1,this.targetRadius=this.baseDistance,e||this.reducedMotion){this.theta=this.initialTheta,this.phi=this.initialPhi,this.radius=this.baseDistance,this._applyCamera();return}this._resetActive=!0,this._resetElapsed=0,this._resetDuration=Nm,this._resetStartTheta=this.theta,this._resetStartPhi=this.phi,this._resetStartRadius=this.radius,this._resetTargetTheta=this.theta+N1(this.initialTheta-this.theta),this._resetTargetPhi=this.initialPhi}shake(e=.5){this.reducedMotion||!vt(e)||e<=0||(this._shakeAmount<=0&&(this._shakeTime=0),this._shakeAmount=It(this._shakeAmount+e,0,I1))}update(e,t){let i=vt(e)?e:NaN,s=i>0?Math.min(i,M1):Number.isFinite(i)?0:S1;this._advanceIdle(s,i,t),this._resetActive?this._advanceReset(s):(this.dragging||this._advanceInertia(s),this._advanceAutoRotate(s),this._advanceZoom(s)),this._advanceShake(s);let r=this.baseDistance*zs,a=this.baseDistance*Hs;vt(this.radius)||(this.radius=this.baseDistance),vt(this.targetRadius)||(this.targetRadius=this.baseDistance),this.radius=It(this.radius,r,a),this.targetRadius=It(this.targetRadius,r,a),this._applyCamera(),this._flushCircle()}_cancelReset(){this._resetActive=!1,this._resetElapsed=0}_markInteraction(){this.idleTime=0,this.autoRotating=!1,this._lastNow=NaN}_advanceIdle(e,t,i){let s=vt(i);if(this.dragging){this.idleTime=0,s&&(this._lastNow=i);return}if(this.idleTime+=e,!s)return;let r=this._lastNow;if(this._lastNow=i,!vt(r)||!vt(t)||t<=0||e<=0)return;let a=i-r;if(a<=0)return;let o=a/t>500?a/1e3:a;o>e*1.5&&(this.idleTime+=Math.min(o-e,L1))}_advanceInertia(e){if(this.thetaVel!==0){let t=Math.exp(-Um*e),i=this.thetaVel*(1-t)/Um;if(this.thetaVel*=t,Math.abs(this.thetaVel)<zm&&(this.thetaVel=0),i!==0&&Number.isFinite(i)){let s=this.theta;this.theta+=i,this._markThetaPath(s,this.theta)}}if(this.phiVel!==0){let t=Math.exp(-Om*e),i=this.phiVel*(1-t)/Om;if(this.phiVel*=t,Math.abs(this.phiVel)<zm&&(this.phiVel=0),i!==0&&Number.isFinite(i)){let s=It(this.phi+i,Bs,ks);(s<=Bs||s>=ks)&&(this.phiVel=0),this.phi=s}}}_advanceAutoRotate(e){let t=this.autoRotateEnabled&&!this.reducedMotion&&!this.dragging&&this.idleTime>=Dm&&Math.abs(this.thetaVel)<Hm&&Math.abs(this.phiVel)<Hm;this.autoRotating=t,t&&e>0&&(this.theta+=x1*e)}_advanceZoom(e){let t=this.baseDistance*zs,i=this.baseDistance*Hs,s=It(this.targetRadius,t,i);if(!vt(this.radius)){this.radius=s;return}let r=s-this.radius;if(Math.abs(r)<=Fm){this.radius=s;return}e<=0||(this.radius+=r*(1-Math.exp(-w1*e)),Math.abs(s-this.radius)<=Fm&&(this.radius=s))}_advanceReset(e){this._resetElapsed+=e;let t=It(this._resetElapsed/this._resetDuration,0,1),i=F1(t);this.theta=this._resetStartTheta+(this._resetTargetTheta-this._resetStartTheta)*i,this.phi=It(this._resetStartPhi+(this._resetTargetPhi-this._resetStartPhi)*i,Bs,ks),this.zoomFactor=1,this.targetRadius=this.baseDistance,this.radius=this._resetStartRadius+(this.baseDistance-this._resetStartRadius)*i,t>=1&&(this._resetActive=!1,this._resetElapsed=0,this.theta=this.initialTheta,this.phi=this.initialPhi,this.radius=this.baseDistance,this.targetRadius=this.baseDistance,this.zoomFactor=1,this.thetaVel=0,this.phiVel=0)}_advanceShake(e){this._shakeAmount<=0||(this._shakeTime+=e,this._shakeAmount*=Math.exp(-C1*e),this._shakeAmount<P1&&(this._shakeAmount=0,this._shakeTime=0))}_time(e){return vt(e)?e:U1()}_recordDragSample(e){let t=this._dragSamples;for(t.length&&e<t[t.length-1].t&&(t.length=0),t.push({t:e,theta:this.theta,phi:this.phi});t.length>2&&e-t[1].t>bd;)t.shift()}_markThetaPath(e,t){if(!vt(e)||!vt(t))return;let i=t-e,s=Math.max(1,Math.ceil(Math.abs(i)/(Xm*.5)));for(let r=0;r<=s;r+=1)this._markSector(e+i*r/s)}_markSector(e){let t=D1(e);t<0||this.visitedSectors.has(t)||(this.visitedSectors.add(t),this.visitedSectors.size>=Do&&!this._circleFired&&(this._circleFired=!0,this._circlePending=!0))}_flushCircle(){if(this._circlePending){this._circlePending=!1;try{this.onCircle()}catch(e){typeof console<"u"&&typeof console.error=="function"&&console.error("[ViewController] onCircle callback threw:",e)}}}_applyCamera(){let e=this.camera;if(!e||!e.position||typeof e.position.set!="function")return;let t=this.target,i=vt(this.theta)?this.theta:this.initialTheta,s=vt(this.phi)?It(this.phi,Bs,ks):this.initialPhi,r=vt(this.radius)?this.radius:this.baseDistance;r=It(r,this.baseDistance*zs,this.baseDistance*Hs);let a=Math.sin(s),o=t.x+r*a*Math.sin(i),c=t.y+r*Math.cos(s),l=t.z+r*a*Math.cos(i);if(this._shakeAmount>0){let h=this._shakeAmount*R1,d=this._shakeTime,u=h*(Math.sin(d*47)+.55*Math.sin(d*71))/1.55,f=h*.78*(Math.sin(d*53)+.5*Math.sin(d*83))/1.5;o+=u,c+=f}e.position.set(o,c,l),typeof e.lookAt=="function"&&e.lookAt(t.x,t.y,t.z)}};var Tt=Math.PI*2,se=Object.freeze({rose:"#ff8db9",blush:"#ffc2d7",pale:"#ffe4ee",gold:"#f3c98d",ivory:"#fff3e8"}),Ed=700,qm=.1,Ym=1,Kr=2,$r=3,O1=4,Km=5,Zm=6,Ad=7,B1=Object.freeze([se.rose,se.blush,se.pale,se.rose,se.blush]),k1=Object.freeze([se.gold,se.gold,se.ivory,se.blush,se.rose,se.gold,se.ivory,se.rose]),z1=Object.freeze([se.rose,se.blush,se.pale,se.blush,se.gold,se.rose,se.ivory,se.pale]),H1=Object.freeze([se.gold,se.ivory,se.rose,se.blush,se.gold,se.pale,se.rose,se.ivory]),G1=Object.freeze([se.ivory,se.gold,se.ivory,se.blush,se.gold,se.pale]),V1=Object.freeze([se.gold,se.ivory,se.blush,se.pale,se.rose,se.gold,se.ivory]),W1=Object.freeze([se.gold,se.gold,se.gold,se.ivory,se.gold,se.ivory,se.blush,se.pale,se.gold,se.rose]),X1=Object.freeze([se.rose,se.rose,se.blush,se.pale,se.rose,se.blush,se.ivory,se.gold,se.rose]),q1=Object.freeze([se.rose,se.rose,se.blush,se.pale,se.ivory,se.rose,se.blush,se.gold,se.gold]),Y1=Object.freeze({gold:se.gold,champagne:se.gold,pink:se.rose,rose:se.rose,blush:se.blush,pale:se.pale,ivory:se.ivory,cream:se.ivory,white:se.ivory});function Te(n,e){return n+Math.random()*(e-n)}function Gn(n){return n[Math.random()*n.length|0]}function Fo(n){return n<=0?0:n>=1?1:n*n*(3-2*n)}function Jm(n,e,t,i){if(n<=0||n>=e)return 0;let s=1;if(t>0&&n<t&&(s=Fo(n/t)),i>0){let r=e-n;r<i&&(s*=Fo(r/i))}return s}function si(n,e){if(n==null)return e;let t=Number(n);return Number.isFinite(t)?t:e}function No(n,e,t){if(n==null||n==="")return e;let i=Math.floor(Number(n));return Number.isFinite(i)?i<=0?0:Math.min(t,i):e}function Z1(n,e){if(typeof n!="string")return e;let t=n.trim();return t?Y1[t.toLowerCase()]||t:e}function Rd(){return typeof window<"u"&&Number.isFinite(window.innerWidth)?window.innerWidth:0}function Cd(){return typeof window<"u"&&Number.isFinite(window.innerHeight)?window.innerHeight:0}function Pd(){return typeof window<"u"&&Number.isFinite(window.devicePixelRatio)&&window.devicePixelRatio>0?window.devicePixelRatio:1}function J1(){if(typeof window>"u"||typeof window.matchMedia!="function")return!1;try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function K1(n){n.beginPath(),n.moveTo(0,.62),n.bezierCurveTo(-1.05,-.05,-.74,-1.12,0,-.5),n.bezierCurveTo(.74,-1.12,1.05,-.05,0,.62),n.closePath()}function $1(n){n.beginPath(),n.moveTo(0,-1),n.quadraticCurveTo(.16,-.16,1,0),n.quadraticCurveTo(.16,.16,0,1),n.quadraticCurveTo(-.16,.16,-1,0),n.quadraticCurveTo(-.16,-.16,0,-1),n.closePath()}function j1(n){n.beginPath(),n.moveTo(0,-1),n.bezierCurveTo(.76,-.62,.88,.34,0,.94),n.bezierCurveTo(-.88,.34,-.76,-.62,0,-1),n.closePath()}function Q1(n){n.beginPath(),n.moveTo(-1,-.42),n.quadraticCurveTo(0,-.62,1,-.42),n.lineTo(1,.42),n.quadraticCurveTo(0,.62,-1,.42),n.closePath()}function eM(n,e,t){let i=e.get(t);return i||(e.size>=32&&e.clear(),i=n.createRadialGradient(0,0,0,0,0,1),i.addColorStop(0,t),i.addColorStop(.3,t),i.addColorStop(1,"rgba(0, 0, 0, 0)"),e.set(t,i)),i}function Uo(n,e,t,i,s,r,a){s<=.05||a<=.004||(n.save(),n.translate(t,i),n.scale(s,s),n.globalAlpha=a,n.fillStyle=eM(n,e,r),n.beginPath(),n.arc(0,0,1,0,Tt),n.fill(),n.restore())}function tM(){return{alive:!1,type:$r,variant:0,x:0,y:0,vx:0,vy:0,gravity:0,drag:0,rot:0,vr:0,flip:0,flipRate:0,wobbleAmp:0,wobbleFreq:0,wobblePhase:0,size:1,age:0,life:1,fadeIn:.12,fadeOut:.5,delay:0,color:se.ivory,alpha:1,additive:!0,twinkleFreq:0,twinklePhase:0,streak:0,x0:0,y0:0,cx:0,cy:0,x1:0,y1:0,duration:1,tail:.2}}function iM(n){return n.alive=!0,n.type=$r,n.variant=0,n.x=0,n.y=0,n.vx=0,n.vy=0,n.gravity=0,n.drag=0,n.rot=0,n.vr=0,n.flip=0,n.flipRate=0,n.wobbleAmp=0,n.wobbleFreq=0,n.wobblePhase=0,n.size=1,n.age=0,n.life=1,n.fadeIn=.12,n.fadeOut=.5,n.delay=0,n.color=se.ivory,n.alpha=1,n.additive=!0,n.twinkleFreq=0,n.twinklePhase=0,n.streak=0,n.x0=0,n.y0=0,n.cx=0,n.cy=0,n.x1=0,n.y1=0,n.duration=1,n.tail=.2,n}function Id(n,e,t,i,s,r,a,o){s<=.05||o<=.004||(Uo(n,e,t,i,s*2.55,a,o*.19),Uo(n,e,t,i,s*1.38,a,o*.1),n.save(),n.translate(t,i),n.rotate(r),n.scale(s,s),n.globalAlpha=o,n.fillStyle=a,$1(n),n.fill(),n.globalAlpha=o*.9,n.fillStyle=se.ivory,n.beginPath(),n.arc(0,0,.24,0,Tt),n.fill(),n.restore())}function nM(n,e,t,i){let s=Fo(Math.min(1,e.age/.26)),r=e.size*(.5+.5*s)*(.92+.14*i),a=e.rot+Math.sin(e.age*e.wobbleFreq*.72+e.wobblePhase)*.17;n.save(),n.translate(e.x,e.y),n.rotate(a),n.scale(r,r),n.globalAlpha=t*.97,n.fillStyle=e.color,K1(n),n.fill(),n.globalAlpha=t*.55,n.fillStyle=se.ivory,n.beginPath(),n.ellipse(-.4,-.44,.2,.1,-.62,0,Tt),n.fill(),n.restore()}function sM(n,e,t,i){let s=Fo(Math.min(1,e.age/.18)),a=.24+.76*Math.abs(Math.cos(e.flip)),o=e.size*(.55+.45*s)*(1-.1*i*i);n.save(),n.translate(e.x,e.y),n.rotate(e.rot),n.scale(o*a,o),n.globalAlpha=t,n.fillStyle=e.color,e.type===Km?(Q1(n),n.fill(),n.globalAlpha=t*.42,n.strokeStyle=se.ivory,n.lineWidth=.16,n.beginPath(),n.moveTo(-.86,-.07),n.quadraticCurveTo(0,.1,.86,-.07),n.stroke()):(j1(n),n.fill(),n.globalAlpha=t*.34,n.fillStyle=se.ivory,n.beginPath(),n.ellipse(-.2,-.34,.22,.1,-.72,0,Tt),n.fill()),n.restore()}function rM(n,e,t,i,s){let r=1,a=t.twinkleFreq>0;a&&(r=.5+.5*Math.sin(t.age*t.twinkleFreq+t.twinklePhase));let o=i*(a?.4+.6*r:1)*(.74+.26*(1-s)),c=t.size*(a?.58+.52*r:.86+.14*(1-s));Id(n,e,t.x,t.y,c,t.rot,t.color,o)}function aM(n,e,t,i,s){let r=t.twinkleFreq>0,a=r?.5+.5*Math.sin(t.age*t.twinkleFreq+t.twinklePhase):1,o=i*(r?.36+.64*a:1),c=t.size*(r?.6+.52*a:.72+.28*(1-s));if(!(c<.15||o<=.004)){if(Uo(n,e,t.x,t.y,c*3.5,t.color,o*.29),Uo(n,e,t.x,t.y,c*1.75,t.color,o*.14),t.streak>0){let l=t.x-t.vx*t.streak,h=t.y-t.vy*t.streak;n.strokeStyle=t.color,n.globalAlpha=o*.72,n.lineWidth=Math.max(.7,c*1.05),n.beginPath(),n.moveTo(t.x,t.y),n.lineTo(l,h),n.stroke(),n.strokeStyle=se.ivory,n.globalAlpha=o*.5,n.lineWidth=Math.max(.45,c*.42),n.beginPath(),n.moveTo(t.x,t.y),n.lineTo(l,h),n.stroke()}n.globalAlpha=o,n.fillStyle=t.color,n.beginPath(),n.arc(t.x,t.y,c,0,Tt),n.fill(),n.globalAlpha=o*.9,n.fillStyle=se.ivory,n.beginPath(),n.arc(t.x,t.y,c*.46,0,Tt),n.fill()}}function oM(n,e,t){let i=Math.min(1,t.age/t.life);if(i<0)return;let s=Math.min(1,t.age/.055),r=Math.pow(1-i,2.2),a=s*r*(t.alpha>0?t.alpha:1);if(a<=.004)return;let o=1-Math.pow(1-Math.min(1,i*1.35),3),c=t.size*(.3+.7*o),l=n.createRadialGradient(t.x,t.y,0,t.x,t.y,c);t.variant===0?(l.addColorStop(0,"rgba(255, 243, 232, 0.68)"),l.addColorStop(.18,"rgba(255, 238, 224, 0.36)"),l.addColorStop(.42,"rgba(243, 201, 141, 0.2)"),l.addColorStop(.68,"rgba(255, 194, 215, 0.08)"),l.addColorStop(.86,"rgba(255, 141, 185, 0.03)"),l.addColorStop(1,"rgba(255, 141, 185, 0)")):(l.addColorStop(0,"rgba(255, 243, 232, 0.7)"),l.addColorStop(.18,"rgba(255, 230, 240, 0.36)"),l.addColorStop(.42,"rgba(255, 141, 185, 0.19)"),l.addColorStop(.68,"rgba(255, 194, 215, 0.08)"),l.addColorStop(.86,"rgba(255, 141, 185, 0.03)"),l.addColorStop(1,"rgba(255, 141, 185, 0)")),n.globalAlpha=a,n.fillStyle=l,n.beginPath(),n.arc(t.x,t.y,c,0,Tt),n.fill();let h=t.size*.19*(.6+.4*a);Id(n,e,t.x,t.y,h,t.age*1.6,se.ivory,a*.9)}function lM(n,e,t){let i=t.duration>0?t.duration:1,s=t.tail>0?t.tail:.2,r=t.age;if(r<0)return;let a=t.fadeIn>0?Math.min(1,r/t.fadeIn):1,o=1;r>i&&(o=1-Fo(Math.min(1,(r-i)/s)));let c=a*o;if(c<=.004)return;let l=Math.min(1,r/i),h=Math.max(0,(r-s)/i);if(l-h<.002)return;let d=t.x0,u=t.y0,f=t.cx,g=t.cy,_=t.x1,p=t.y1,m=t.size>0?t.size:1,v=8,b=0,y=0;for(let C=1;C<=v;C++){let A=C/v,L=h+(l-h)*A,D=1-L,O=D*D*d+2*D*L*f+L*L*_,P=D*D*u+2*D*L*g+L*L*p;if(C===1){let V=1-h;b=V*V*d+2*V*h*f+h*h*_,y=V*V*u+2*V*h*g+h*h*p}let k=Math.pow(A,1.7);n.strokeStyle=se.gold,n.globalAlpha=c*k*.3,n.lineWidth=(1+4.4*A)*m,n.beginPath(),n.moveTo(b,y),n.lineTo(O,P),n.stroke(),n.strokeStyle=A<.42?se.blush:A<.74?se.pale:se.ivory,n.globalAlpha=c*k,n.lineWidth=(.7+1.8*A)*m,n.beginPath(),n.moveTo(b,y),n.lineTo(O,P),n.stroke(),b=O,y=P}let E=1-l,T=E*E*d+2*E*l*f+l*l*_,x=E*E*u+2*E*l*g+l*l*p,M=.88+.12*Math.sin(r*22);Uo(n,e,T,x,23*m*M,se.gold,c*.28),Id(n,e,T,x,8.8*m*M,r*1.4,se.ivory,c)}var ph=class{constructor(e,t={}){if(!e||typeof e.getContext!="function")throw new TypeError("ParticleFX needs a canvas element.");let i=e.getContext("2d");if(!i)throw new Error("ParticleFX could not acquire a 2D canvas context.");this.canvas=e,this.ctx=i,this.particles=[],this.reducedMotion=t.reducedMotion!==void 0?!!t.reducedMotion:J1(),this.width=0,this.height=0,this.dpr=1,this._pool=[],this._cursor=0,this._dirty=!1,this._tone=0,this._bw=0,this._bh=0,this._sx=1,this._sy=1,this._glowCache=new Map,e.style&&(e.style.position||(e.style.position="fixed"),e.style.top||(e.style.top="0"),e.style.left||(e.style.left="0"),e.style.display||(e.style.display="block"),e.style.pointerEvents="none"),typeof e.setAttribute=="function"&&!(typeof e.hasAttribute=="function"&&e.hasAttribute("aria-hidden"))&&e.setAttribute("aria-hidden","true");let s=Rd()||e.clientWidth||1,r=Cd()||e.clientHeight||1;this.resize(s,r,Pd())}get activeCount(){return this.particles.length}resize(e,t,i=Pd()){let s=Number(e),r=Number(t),a=Math.max(1,Math.round(Number.isFinite(s)&&s>0?s:Rd()||this.width||1)),o=Math.max(1,Math.round(Number.isFinite(r)&&r>0?r:Cd()||this.height||1)),c=Number(i),l=Math.max(.5,Math.min(4,Number.isFinite(c)&&c>0?c:Pd())),h=this.canvas,d=Math.max(1,Math.round(a*l)),u=Math.max(1,Math.round(o*l)),f=this._bw!==d||this._bh!==u||h.width!==d||h.height!==u;if(this.width=a,this.height=o,this.dpr=l,this._bw=d,this._bh=u,this._sx=d/a,this._sy=u/o,h.style){let _=`${a}px`,p=`${o}px`;h.style.width!==_&&(h.style.width=_),h.style.height!==p&&(h.style.height=p)}f&&(h.width=d,h.height=u,this._dirty=!1);let g=this.ctx;g.setTransform(this._sx,0,0,this._sy,0,0),g.lineCap="round",g.lineJoin="round",g.globalAlpha=1,g.globalCompositeOperation="source-over"}setReducedMotion(e){this.reducedMotion=!!e}clear(){let e=this.particles,t=this._pool;for(let i=0;i<e.length;i++){let s=e[i];s.alive=!1,t.length<Ed&&t.push(s)}e.length=0,this._cursor=0,this._wipe(),this._dirty=!1}update(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return;let i=t>.5?t/1e3:t;i>qm&&(i=qm);let s=this.particles;if(s.length===0)return;for(let a=0;a<s.length;a++){let o=s[a];if(o.age+=i,o.age<0)continue;if(o.type===Ad){o.age>=o.life&&(o.alive=!1);continue}if(o.age>=o.life){o.alive=!1;continue}if(o.drag>0){let l=Math.exp(-o.drag*i);o.vx*=l,o.vy*=l}o.gravity!==0&&(o.vy+=o.gravity*i);let c=o.vx;o.wobbleAmp!==0&&(c+=Math.sin(o.age*o.wobbleFreq+o.wobblePhase)*o.wobbleAmp),o.x+=c*i,o.y+=o.vy*i,o.vr!==0&&(o.rot+=o.vr*i),o.flipRate!==0&&(o.flip+=o.flipRate*i)}let r=0;for(let a=0;a<s.length;a++){let o=s[a];o.alive?(r!==a&&(s[r]=o),r++):this._pool.length<Ed&&this._pool.push(o)}s.length=r}render(){let e=this.particles,t=this.ctx;if(e.length===0){this._dirty&&(this._wipe(),this._dirty=!1);return}this._wipe();let i=this.width,s=this.height,r=110,a=this._glowCache,o=!1;t.globalCompositeOperation="source-over";for(let c=0;c<e.length;c++){let l=e[c];if(l.additive||l.age<0||l.x<-r||l.x>i+r||l.y<-r||l.y>s+r)continue;let h=Jm(l.age,l.life,l.fadeIn,l.fadeOut);if(h<=.004)continue;let d=l.age/l.life;l.type===Ym?nM(t,l,h,d):sM(t,l,h,d),o=!0}t.globalCompositeOperation="lighter";for(let c=0;c<e.length;c++){let l=e[c];if(!l.additive||l.age<0)continue;if(l.type===Ad){l.age<l.life&&(lM(t,a,l),o=!0);continue}if(l.type===Zm){l.age<l.life&&(oM(t,a,l),o=!0);continue}if(l.x<-r||l.x>i+r||l.y<-r||l.y>s+r)continue;let h=Jm(l.age,l.life,l.fadeIn,l.fadeOut);if(h<=.004)continue;let d=l.age/l.life;l.type===Kr?rM(t,a,l,h,d):aM(t,a,l,h,d),o=!0}t.globalCompositeOperation="source-over",t.globalAlpha=1,this._dirty=o}hearts({x:e,y:t,count:i,spread:s}={}){let r=No(i,14,60);if(r<=0)return 0;let a=this._scaledCount(r),o=si(e,this.width*.5),c=si(t,this.height*.56),l=Math.max(0,si(s,86)),h=this.reducedMotion?.82:1;for(let d=0;d<a;d++){let u=this._fresh();u.type=Ym,u.additive=!1;let f=Math.random()*Tt,g=Math.sqrt(Math.random());u.x=o+Math.cos(f)*g*l*.62,u.y=c+Math.sin(f)*g*l*.34+8,u.vx=Te(-22,22)+(u.x-o)*.16,u.vy=-Te(54,122)*h,u.gravity=-9,u.drag=.7,u.rot=Te(-.26,.26),u.vr=Te(-.25,.25),u.wobbleAmp=Te(10,34)*h,u.wobbleFreq=Te(1.1,2.2),u.wobblePhase=Math.random()*Tt,u.size=Te(6.6,13.2),u.life=Te(1.9,3),u.fadeIn=.22,u.fadeOut=.86,u.delay=Math.random()*.12,u.age=-u.delay,u.color=Gn(B1)}return a}sparkles({x:e,y:t,count:i,color:s,spread:r}={}){let a=No(i,12,48);if(a<=0)return 0;let o=this._scaledCount(a),c=si(e,this.width*.5),l=si(t,this.height*.5),h=Math.max(0,si(r,34)),d=Z1(s,null),u=this.reducedMotion?.82:1;for(let f=0;f<o;f++){let g=this._fresh();g.additive=!0;let _=Math.random()*Tt,p=(.18+.82*Math.sqrt(Math.random()))*h;g.x=c+Math.cos(_)*p,g.y=l+Math.sin(_)*p*.82;let m=Te(16,80)*u;g.vx=Math.cos(_)*m+Te(-8,8),g.vy=Math.sin(_)*m-Te(4,20)*u,g.gravity=-8,g.drag=2.4,g.rot=Math.random()*Tt,g.vr=Te(-.9,.9),g.color=d||Gn(k1),g.life=Te(1.3,2.3),g.fadeIn=.09,g.fadeOut=.6,g.delay=Math.random()*.24,g.age=-g.delay,f%4===3?(g.type=$r,g.size=Te(1.1,2.4),g.twinkleFreq=Te(7,14),g.twinklePhase=Math.random()*Tt):(g.type=Kr,g.size=Te(3.6,9.2),g.twinkleFreq=Te(6,13),g.twinklePhase=Math.random()*Tt)}return o}confetti({x:e,y:t,count:i}={}){let s=No(i,30,90);if(s<=0)return 0;let r=this._scaledCount(s),a=si(e,this.width*.5),o=si(t,this.height*.28),c=this.reducedMotion?.82:1;for(let l=0;l<r;l++){let h=this._fresh(),d=Math.random()<.42;h.type=d?Km:O1,h.variant=d?1:0,h.additive=!1,h.x=a+Te(-56,56),h.y=o+Te(-20,12),h.vx=Te(-150,150)*c,h.vy=-Te(85,225)*c,h.gravity=Te(104,162),h.drag=Te(.86,1.24),h.rot=Math.random()*Tt,h.vr=Te(-1.7,1.7),h.flip=Math.random()*Tt,h.flipRate=Te(2.8,6.2),h.wobbleAmp=Te(26,74)*c,h.wobbleFreq=Te(2.2,4.8),h.wobblePhase=Math.random()*Tt,h.size=d?Te(6.4,10.8):Te(4.8,8.8),h.life=Te(2.4,3.25),h.fadeIn=.12,h.fadeOut=.8,h.delay=Math.random()*.14,h.age=-h.delay,h.color=Gn(d?H1:z1)}return r}shootingStar({fromX:e,fromY:t,toX:i,toY:s,duration:r}={}){let a=this.width||Rd()||1,o=this.height||Cd()||1,c=si(e,a*.84),l=si(t,o*.12),h=si(i,a*.44),d=si(s,o*.44),u=h-c,f=d-l,g=Math.hypot(u,f);g<24&&(h=c+120,d=l+78,u=h-c,f=d-l,g=Math.hypot(u,f));let _=-f/g,p=u/g;p>0&&(_=-_,p=-p);let m=Math.min(g*.25,150)*(this.reducedMotion?.78:1),v=(c+h)*.5+_*m,b=(l+d)*.5+p*m,y=r===void 0?g/560:Number(r),E=Number.isFinite(y)?y:g/560;E=Math.max(.65,Math.min(2,E)),this.reducedMotion&&(E*=1.18),E>2.2&&(E=2.2);let T=Math.min(.46,E*.36),x=0,M=this._fresh();M.type=Ad,M.additive=!0,M.x0=c,M.y0=l,M.cx=v,M.cy=b,M.x1=h,M.y1=d,M.x=h,M.y=d,M.duration=E,M.tail=T,M.life=E+T+.08,M.fadeIn=.1,M.fadeOut=T+.08,M.size=this.reducedMotion?.82:1,M.color=se.ivory,x++;let C=Math.max(10,Math.min(36,Math.round(g/26))),A=this._scaledCount(C);for(let D=0;D<A;D++){let O=(D+.5)/A,P=1-O,k=P*P*c+2*P*O*v+O*O*h,V=P*P*l+2*P*O*b+O*O*d,B=this._fresh(),ne=Math.random()<.28;B.type=ne?$r:Kr,B.additive=!0,B.x=k+Te(-7,7),B.y=V+Te(-7,7),B.vx=Te(-11,11),B.vy=Te(-9,15),B.gravity=9,B.drag=1.5,B.rot=Math.random()*Tt,B.vr=Te(-.9,.9),B.twinkleFreq=Te(7,14),B.twinklePhase=Math.random()*Tt,B.size=ne?Te(1,2.1):Te(2.6,6.6),B.life=Te(.6,1.15),B.fadeIn=.06,B.fadeOut=.62,B.delay=O*E*.94+Te(0,.04),B.age=-B.delay,B.color=Gn(G1),x++}let L=this.reducedMotion?2:4;for(let D=0;D<L;D++){let O=this._fresh();O.type=Kr,O.additive=!0,O.x=h+Te(-12,12),O.y=d+Te(-12,12),O.vx=Te(-14,14),O.vy=Te(-16,8),O.gravity=14,O.drag=1.8,O.rot=Math.random()*Tt,O.vr=Te(-.9,.9),O.twinkleFreq=Te(6,12),O.twinklePhase=Math.random()*Tt,O.size=Te(2.8,6.4),O.life=Te(.6,1.1),O.fadeIn=.06,O.fadeOut=.6,O.delay=E+Te(0,.06),O.age=-O.delay,O.color=Math.random()<.5?se.ivory:se.gold,x++}return x}firework({x:e,y:t,count:i,heart:s,shape:r}={}){let a=No(i,44,96);if(a<=0)return 0;let o=this._scaledCount(a),c=si(e,this.width*.5),l=si(t,this.height*.42),h=s===!0||r==="heart",d=this.reducedMotion,u=d?.82:1,f;h?f=1:(f=this._tone,this._tone=1-this._tone);let g=this._fresh();g.type=Zm,g.additive=!0,g.variant=f,g.x=c,g.y=l,g.size=(h?104:124)*(d?.52:1),g.life=d?.4:.52,g.fadeIn=0,g.fadeOut=0,g.alpha=d?.62:1;let _=1;for(let p=0;p<o;p++){let m=this._fresh();m.additive=!0,m.x=c,m.y=l;let v;if(h?v=Math.random()<.62:v=(p&1)===0||Math.random()<.22,h){let b=(p+Te(0,1))/o*Tt,y=Math.sin(b),E=Math.cos(b),T=16*y*y*y,x=13*E-5*Math.cos(2*b)-2*Math.cos(3*b)-Math.cos(4*b),M=T/16,C=x/17,A=Math.hypot(M,C)||1,L=282*A*u*Te(.9,1.08);m.vx=M/A*L,m.vy=-C/A*L,m.gravity=26,m.drag=1.85,m.color=Gn(q1),m.size=v?Te(3.4,7.6):Te(1.3,2.4),m.life=Te(1.35,2.25),m.fadeIn=.06,m.fadeOut=.74}else{let b=(p+Te(0,1))/o*Tt,y=300*u*Math.pow(Te(.42,1),.72);m.vx=Math.cos(b)*y,m.vy=Math.sin(b)*y,m.gravity=58,m.drag=1.75,m.color=Gn(f===0?W1:X1),m.size=v?Te(3.8,8.8):Te(1.3,2.6),m.life=Te(1.35,2.25),m.fadeIn=.05,m.fadeOut=.72}v?(m.type=Kr,m.rot=Math.random()*Tt,m.vr=Te(-.9,.9),m.twinkleFreq=Te(5,11),m.twinklePhase=Math.random()*Tt):(m.type=$r,m.streak=Te(.032,.064),m.twinkleFreq=0),m.delay=Te(0,.06),m.age=-m.delay,_++}return _}stardust({x:e,y:t,count:i,radius:s}={}){let r=No(i,18,80);if(r<=0)return 0;let a=this._scaledCount(r),o=si(e,this.width*.5),c=si(t,this.height*.5),l=Math.min(this.width||1,this.height||1),h=Math.max(42,Math.min(112,l*.12)),d=Math.max(8,si(s,h)),u=this.reducedMotion?.82:1,f=this.reducedMotion?.34:.46;for(let g=0;g<a;g++){let _=this._fresh(),p=g%3===2;_.type=p?$r:Kr,_.additive=!0;let m=Math.random()*Tt,v=Math.sqrt(Math.random())*d;_.x=o+Math.cos(m)*v,_.y=c+Math.sin(m)*v*.74,_.vx=Math.cos(m)*Te(2,13)*u+Te(-4,4),_.vy=Math.sin(m)*Te(2,9)*u-Te(4,16)*u,_.gravity=-4,_.drag=.9,_.rot=Math.random()*Tt,_.vr=Te(-.7,.7),_.twinkleFreq=Te(4.5,11),_.twinklePhase=Math.random()*Tt,_.size=p?Te(.9,2.1):Te(2.2,5.8),_.life=Te(1.45,2.55),_.fadeIn=.26,_.fadeOut=.82,_.delay=Math.random()*f,_.age=-_.delay,_.color=Gn(V1)}return a}_wipe(){let e=this.ctx;e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.globalCompositeOperation="source-over",e.clearRect(0,0,this.canvas.width,this.canvas.height),e.setTransform(this._sx,0,0,this._sy,0,0),e.lineCap="round",e.lineJoin="round"}_acquire(){let e=this.particles;if(e.length<Ed){let i=this._pool.length>0?this._pool.pop():tM();return e.push(i),i}let t=this._cursor%e.length;return this._cursor=(this._cursor+1)%e.length,e[t]}_fresh(){let e=iM(this._acquire());return this._dirty=!0,e}_scaledCount(e){return e<=0?0:this.reducedMotion?Math.max(1,Math.round(e*.35)):e}};var t0="pinkmas.sound.v1";function Vs(n,e,t){return n<e?e:n>t?t:n}function di(n){if(!(!n||typeof n.disconnect!="function"))try{n.disconnect()}catch{}}function i0(n=2654435769){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Ni(n){let e=Number(n);return Number.isFinite(e)?440*Math.pow(2,(e-69)/12):440}var $={C3:48,D3:50,F3:53,G3:55,Bb3:58,E4:64,F4:65,G4:67,A4:69,Bb4:70,C5:72,D5:74,E5:76,F5:77,G5:79,A5:81,Bb5:82,C6:84,D6:86,E6:88,F6:89,G6:91,A6:93,C7:96},n0=[{bass:$.F3,chord:[$.A4,$.C5],melody:[[0,$.A5],[1,$.C6],[2,$.A5]]},{bass:$.D3,chord:[$.F4,$.A4],melody:[[0,$.D6],[1,$.A5],[2,$.F5]]},{bass:$.Bb3,chord:[$.Bb4,$.D5],melody:[[0,$.Bb5],[1,$.D6],[1.5,$.C6],[2,$.Bb5]]},{bass:$.C3,chord:[$.G4,$.C5],melody:[[0,$.C6],[1,$.G5],[2,$.E5]]},{bass:$.F3,chord:[$.A4,$.C5],melody:[[0,$.A5],[1,$.C6],[2,$.F6]]},{bass:$.D3,chord:[$.F4,$.A4],melody:[[0,$.D6],[1,$.A5],[2,$.F5]]},{bass:$.Bb3,chord:[$.Bb4,$.D5],melody:[[0,$.Bb5],[1,$.D6],[2,$.C6]]},{bass:$.C3,chord:[$.E4,$.Bb4],melody:[[0,$.C6],[1,$.Bb5],[2,$.G5]]},{bass:$.Bb3,chord:[$.Bb4,$.D5],melody:[[0,$.Bb5],[1,$.D6],[2,$.Bb5]]},{bass:$.F3,chord:[$.A4,$.C5],melody:[[0,$.A5],[1,$.C6],[2,$.F6]]},{bass:$.G3,chord:[$.Bb4,$.D5],melody:[[0,$.G5],[1,$.Bb5],[1.5,$.A5],[2,$.G5]]},{bass:$.C3,chord:[$.G4,$.C5],melody:[[0,$.C6],[1,$.Bb5],[2,$.G5]]},{bass:$.Bb3,chord:[$.Bb4,$.D5],melody:[[0,$.Bb5],[1,$.D6],[1.5,$.C6],[2,$.D6]]},{bass:$.F3,chord:[$.A4,$.C5],melody:[[0,$.C6],[1,$.A5],[2,$.F5]]},{bass:$.C3,chord:[$.E4,$.Bb4],melody:[[0,$.C6],[1,$.Bb5],[2,$.G5]]},{bass:$.F3,chord:[$.A4,$.C5],melody:[[0,$.F5],[1,$.A5],[2,$.C6]]}],s0=80,r0=3,cM=n0.length*r0,mh=cM*(60/s0);function hM(){let n=[];return n0.forEach((e,t)=>{let i=t*r0;n.push({beat:i,midi:e.bass,velocity:.44,role:"bass",pan:0}),n.push({beat:i+1,midi:e.chord[0],velocity:.24,role:"chord",pan:-.12}),n.push({beat:i+1,midi:e.chord[1],velocity:.24,role:"chord",pan:.12}),n.push({beat:i+2,midi:e.chord[0],velocity:.2,role:"chord",pan:-.1}),n.push({beat:i+2,midi:e.chord[1],velocity:.2,role:"chord",pan:.1});for(let[s,r]of e.melody){let o=!Number.isInteger(s)?.42:s===0?.62:s===1?.54:.48;n.push({beat:i+s,midi:r,velocity:o,role:"melody",pan:0})}}),n.sort((e,t)=>e.beat-t.beat),n}var uM=hM(),dM=60/s0,$m=Object.freeze([72,74,77,79,81,84,86]),jm=Object.freeze([[1,.74],[2,.18],[3,.06],[4.2,.02]]),Qm=Object.freeze([[.5,.1],[1,.66],[2,.18],[2.76,.09],[4.07,.05]]);function fM(n){return Vs(1.95-(n-48)*.024,.72,1.95)}function pM(n){return n>84?Math.max(.72,1-(n-84)*.035):1}function mM(n={}){let e=Math.max(1,Math.floor(Number(n.sampleRate)||48e3)),t=Math.max(.05,Number.isFinite(Number(n.duration))&&n.duration!==null&&n.duration!==""?Number(n.duration):2.4),i=Math.max(.05,Number(n.decay)||3.2),s=Vs(Number(n.damping)||.3,.01,1),r=Math.max(.001,Number(n.targetPeak)||.82),a=Number.isFinite(n.seed)?n.seed:5370206,o=Math.max(1,Math.round(e*t)),c=Number.isFinite(Number(n.predelay))&&n.predelay!==null&&n.predelay!==""?Math.max(0,Number(n.predelay)):.014,l=Vs(Math.floor(c*e),0,Math.max(0,o-1)),h=i0(a),d=new Float32Array(o),u=new Float32Array(o),f=.008,g=.14,_=0,p=0;for(let b=l;b<o;b++){let y=(b-l)/e,E=(o-b)/e,T=Math.min(1,y/f)*Math.exp(-i*y)*Math.min(1,E/g);_+=s*(h()*2-1-_),p+=s*(h()*2-1-p),d[b]=_*T,u[b]=p*T}let m=[[.011,.34,-.18],[.023,-.22,.26],[.037,.17,.14],[.061,-.1,-.16]];for(let[b,y,E]of m){let T=l+Math.round(b*e);T<o&&(d[T]+=y,u[T]+=E)}let v=0;for(let b=0;b<o;b++){let y=Math.abs(d[b]),E=Math.abs(u[b]);y>v&&(v=y),E>v&&(v=E)}if(v>1e-9){let b=r/v;for(let y=0;y<o;y++)d[y]*=b,u[y]*=b}return{sampleRate:e,duration:o/e,left:d,right:u}}function e0(n,e){try{if(typeof n.cancelAndHoldAtTime=="function"){n.cancelAndHoldAtTime(e);return}}catch{}let t=n.value;try{n.cancelScheduledValues(e)}catch{}try{n.setValueAtTime(t,e)}catch{}}function Ld(n,e,t,i,s,r){let a=Math.max(.003,i),o=Math.max(0,s),c=Math.max(.02,r),l=e+a+o,h=l+c;return n.setValueAtTime(0,e),n.linearRampToValueAtTime(t,e+a),n.setValueAtTime(t,l),n.exponentialRampToValueAtTime(1e-4,h),n.linearRampToValueAtTime(0,h+.02),h+.02}function gM(){try{let n=globalThis.localStorage;return!!n&&n.getItem(t0)==="off"}catch{return!1}}function _M(n){try{let e=globalThis.localStorage;e&&e.setItem(t0,n?"off":"on")}catch{}}var gh=class{constructor(){this._ctx=null,this._master=null,this._musicBus=null,this._fxBus=null,this._reverb=null,this._reverbWet=null,this._noiseBuffer=null,this._noiseBufferRate=0,this._stateHandler=null,this._muted=gM(),this._unlocked=!1,this._disposed=!1,this._musicWanted=!1,this._musicActive=!1,this._musicTimer=null,this._musicVoices=new Set,this._eventIndex=0,this._loopBaseTime=0,this._nextNoteTime=0}get muted(){return this._muted}get unlocked(){return this._unlocked&&!this._disposed&&!!this._ctx&&this._ctx.state!=="closed"}get musicPlaying(){return this._musicActive&&!this._muted&&!this._disposed&&!!this._ctx&&this._ctx.state==="running"}async unlock(){if(this._disposed)return!1;let e=this._ensureContext();if(!e||e.state==="closed")return!1;if(e.state!=="running")try{await e.resume()}catch{}let t=e.state==="running";return this._unlocked=t,t?(this._applyMasterGain(!1),this._musicWanted&&!this._muted&&!this._musicActive&&this._beginMusic(),!0):!1}async suspend(){if(this._disposed)return;let e=this._ctx;if(!(!e||e.state==="closed")){this._cancelScheduler(),this._fadeOutMusicVoices(.1);try{e.state!=="closed"&&await e.suspend()}catch{}}}async resume(){if(this._disposed)return!1;let e=this._ctx;if(!e||e.state==="closed")return!1;if(e.state!=="running")try{await e.resume()}catch{}return e.state==="running"?(this._unlocked=!0,this._applyMasterGain(!1),this._musicWanted&&!this._muted&&!this._musicActive&&this._beginMusic(),!0):!1}async dispose(){if(this._disposed)return;this._disposed=!0,this._musicWanted=!1,this._unlocked=!1,this._cancelScheduler();let e=this._ctx,t=Array.from(this._musicVoices);this._musicVoices.clear();for(let i of t)try{i.cleanup()}catch{}if(e&&this._stateHandler&&typeof e.removeEventListener=="function")try{e.removeEventListener("statechange",this._stateHandler)}catch{}if(this._stateHandler=null,this._noiseBuffer=null,this._noiseBufferRate=0,this._master=null,this._musicBus=null,this._fxBus=null,this._reverb=null,this._reverbWet=null,this._ctx=null,e&&e.state!=="closed"&&typeof e.close=="function")try{await e.close()}catch{}}setMuted(e){let t=!!e;if(_M(t),this._muted===t||(this._muted=t,this._disposed))return;if(t){this._stopMusicInternal(),this._applyMasterGain(!0);return}this._applyMasterGain(!1);let i=this._ctx;if(!i||i.state==="closed"){this._musicWanted&&this.unlock();return}if(i.state!=="running"){this.unlock();return}this._unlocked=!0,this._musicWanted&&!this._musicActive&&this._beginMusic()}async startMusic(){return this._disposed||(this._musicWanted=!0,this._muted)?!1:!await this.unlock()||this._disposed||this._muted||!this._musicWanted?!!this.musicPlaying:(this._musicActive||this._beginMusic(),this.musicPlaying)}stopMusic(){this._musicWanted=!1,!this._disposed&&this._stopMusicInternal()}chime(e=0){let t=Number(e),i=Number.isFinite(t)?Vs(Math.round(t),0,$m.length-1):0,s=$m[i];this._runFx((r,a)=>{this._playPluck(r,this._fxBus,Ni(s),a,{gain:.62,decay:1.75})})}sparkle(){this._runFx((e,t)=>{let i=[$.C6,$.D6,$.F6,$.G6,$.A6,$.C7],s=[-.42,.34,-.18,.46,-.28,.22],r=[.3,.27,.24,.21,.18,.15];i.forEach((a,o)=>{this._playPluck(e,this._fxBus,Ni(a),t+o*.055,{gain:r[o],decay:.9-o*.05,pan:s[o]})}),this._playNoise(e,this._fxBus,t+.02,{gain:.45,attack:.14,hold:.08,release:.6,filter:"bandpass",freq:2600,endFreq:3600,q:1.1,pan:.1})})}wish(){this._runFx((e,t)=>{this._playTone(e,this._fxBus,t,{freq:Ni($.F4),gain:.18,attack:.35,hold:.85,release:.85}),this._playTone(e,this._fxBus,t+.05,{freq:Ni($.C5),endFreq:Ni($.C6),gain:.09,attack:.4,hold:.45,release:.85,glide:1.1});let i=[$.F5,$.A5,$.C6,$.F6],s=[-.2,.15,-.1,.25];i.forEach((r,a)=>{this._playPluck(e,this._fxBus,Ni(r),t+.02+a*.13,{gain:.42-a*.035,decay:1.8-a*.08,pan:s[a]})}),this._playNoise(e,this._fxBus,t+.1,{gain:.34,attack:.5,hold:.25,release:.8,filter:"bandpass",freq:1600,endFreq:3e3,q:1,pan:.05})})}heart(){this._runFx((e,t)=>{let i=(s,r,a)=>{this._playTone(e,this._fxBus,s,{freq:r,endFreq:r*.5,gain:a,attack:.012,hold:.03,release:.2,glide:.16})};i(t,128,.55),i(t+.23,112,.4),this._playPluck(e,this._fxBus,Ni($.F5),t+.04,{gain:.25,decay:1.5,pan:-.12}),this._playPluck(e,this._fxBus,Ni($.A5),t+.15,{gain:.21,decay:1.5,pan:.12})})}storm(){this._runFx((e,t)=>{this._playNoise(e,this._fxBus,t,{gain:1.9,attack:1.2,hold:.7,release:1.7,filter:"bandpass",freq:300,endFreq:660,settleFreq:340,q:.7,pan:-.35,offset:0}),this._playNoise(e,this._fxBus,t+.15,{gain:1,attack:1.35,hold:.55,release:1.6,filter:"bandpass",freq:780,endFreq:1250,settleFreq:820,q:.9,pan:.35,offset:1.4}),this._playTone(e,this._fxBus,t+.2,{freq:72,endFreq:58,gain:.11,attack:1.4,hold:.5,release:1.5,glide:2.4})})}bell(){this._runFx((e,t)=>{this._playPluck(e,this._fxBus,Ni($.A5),t,{gain:.8,decay:1.8,partials:Qm,pan:-.1}),this._playPluck(e,this._fxBus,Ni($.E6),t+.15,{gain:.46,decay:1.4,partials:Qm,pan:.15})})}letter(){this._runFx((e,t)=>{this._playNoise(e,this._fxBus,t,{gain:.95,attack:.05,hold:.08,release:.28,filter:"bandpass",freq:2300,endFreq:1500,q:.7,pan:-.2,offset:0}),this._playNoise(e,this._fxBus,t+.17,{gain:.65,attack:.06,hold:.06,release:.32,filter:"bandpass",freq:1700,endFreq:1200,q:.7,pan:.2,offset:.9});let i=[$.F5,$.A5,$.C6,$.F6],s=[-.15,.12,-.08,.18];i.forEach((r,a)=>{this._playPluck(e,this._fxBus,Ni(r),t+.05+a*.11,{gain:.3-a*.025,decay:1.5,pan:s[a]})}),this._playTone(e,this._fxBus,t+.04,{freq:Ni($.F4),gain:.15,attack:.22,hold:.6,release:.8})})}uiClick(){this._runFx((e,t)=>{this._playTone(e,this._fxBus,t,{freq:760,endFreq:540,type:"triangle",gain:.2,attack:.004,hold:.012,release:.07,glide:.08}),this._playNoise(e,this._fxBus,t,{gain:.4,attack:.004,hold:.004,release:.035,filter:"bandpass",freq:2400,q:1.2})})}_ensureContext(){if(this._disposed)return null;if(this._ctx)return this._ctx;let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(typeof e!="function")return null;let t;try{t=new e}catch{return null}try{this._buildGraph(t)}catch{try{typeof t.close=="function"&&t.close()}catch{}return null}this._ctx=t;let i=()=>{if(this._ctx!==t||this._disposed)return;let s=t.state;s==="running"?(this._unlocked=!0,this._musicWanted&&!this._muted&&!this._musicActive&&(this._applyMasterGain(!1),this._beginMusic())):s==="suspended"?this._musicActive&&(this._cancelScheduler(),this._fadeOutMusicVoices(.08)):s==="closed"&&(this._unlocked=!1,this._cancelScheduler())};if(this._stateHandler=i,typeof t.addEventListener=="function")t.addEventListener("statechange",i);else try{t.onstatechange=i}catch{}return t}_buildGraph(e){let t=e.createGain();t.gain.value=this._muted?0:.18,t.connect(e.destination);let i=e.createGain();i.gain.value=1.25,i.connect(t);let s=e.createGain();s.gain.value=.85,s.connect(t);let r=null,a=null,o=Number(e.sampleRate)>0?e.sampleRate:48e3;if(typeof e.createConvolver=="function"&&typeof e.createBuffer=="function")try{let c=mM({sampleRate:o}),l=e.createBuffer(2,c.left.length,o);l.getChannelData(0).set(c.left),l.getChannelData(1).set(c.right),r=e.createConvolver(),r.buffer=l;try{r.normalize=!0}catch{}a=e.createGain(),a.gain.value=.42,r.connect(a),a.connect(t);let h=e.createGain();h.gain.value=.62,i.connect(h),h.connect(r);let d=e.createGain();d.gain.value=.38,s.connect(d),d.connect(r)}catch{di(a),di(r),r=null,a=null}this._master=t,this._musicBus=i,this._fxBus=s,this._reverb=r,this._reverbWet=a}_applyMasterGain(e=!1){let t=this._ctx,i=this._master;if(!t||!i||t.state==="closed")return;let s=this._muted?0:.18,r=t.currentTime;try{e0(i.gain,r),i.gain.linearRampToValueAtTime(s,r+(e?.025:.04))}catch{try{i.gain.value=s}catch{}}}_beginMusic(){if(this._disposed||this._musicActive||this._muted||!this._musicWanted)return!1;let e=this._ctx;return!e||e.state!=="running"||!this._musicBus?!1:(this._musicTimer!==null&&(clearInterval(this._musicTimer),this._musicTimer=null),this._musicActive=!0,this._eventIndex=0,this._loopBaseTime=e.currentTime+.12,this._nextNoteTime=this._loopBaseTime,this._scheduleTick(),this._musicTimer=setInterval(()=>this._scheduleTick(),100),!0)}_cancelScheduler(){this._musicActive=!1,this._musicTimer!==null&&(clearInterval(this._musicTimer),this._musicTimer=null)}_stopMusicInternal(){this._cancelScheduler(),this._fadeOutMusicVoices(.32)}_fadeOutMusicVoices(e=.32){if(this._musicVoices.size===0)return;let t=Array.from(this._musicVoices);this._musicVoices.clear();let i=this._ctx;if(!i||i.state==="closed"){for(let r of t)try{r.cleanup()}catch{}return}let s=i.currentTime;for(let r of t)try{r.fadeOut(s,e)}catch{try{r.cleanup()}catch{}}}_scheduleTick(){if(!this._musicActive||this._disposed)return;let e=this._ctx;if(!e||e.state!=="running")return;let t=uM,i=dM,s=e.currentTime;if(this._nextNoteTime<s-.05){let o=Math.max(0,Math.floor((s-.05-this._loopBaseTime)/mh));this._loopBaseTime+=o*mh;let c=0;for(;c<t.length&&this._loopBaseTime+t[c].beat*i<s-.05;)c++;c>=t.length&&(c=0,this._loopBaseTime+=mh),this._eventIndex=c,this._nextNoteTime=this._loopBaseTime+t[c].beat*i}let r=s+.35,a=0;for(;this._nextNoteTime<r&&a<64;){a++;let o=t[this._eventIndex];this._scheduleMusicNote(o,this._nextNoteTime),this._eventIndex++,this._eventIndex>=t.length&&(this._eventIndex=0,this._loopBaseTime+=mh),this._nextNoteTime=this._loopBaseTime+t[this._eventIndex].beat*i}}_scheduleMusicNote(e,t){let i=this._ctx;!i||!this._musicBus||t<i.currentTime-.02||this._playPluck(i,this._musicBus,Ni(e.midi),t,{gain:e.velocity*pM(e.midi),decay:fM(e.midi),partials:jm,pan:e.pan||0,track:this._musicVoices})}_runFx(e){if(this._disposed||this._muted)return;let t=this._ctx;if(!t||t.state==="closed"||!this._fxBus)return;let i=()=>{try{e(t,t.currentTime+.012)}catch{}};if(t.state==="running"){this._unlocked=!0,i();return}try{Promise.resolve(t.resume()).then(()=>{this._disposed||this._muted||this._ctx!==t||t.state!=="running"||(this._unlocked=!0,i())}).catch(()=>{})}catch{}}_getNoiseBuffer(e){let t=Math.max(8e3,Math.floor(Number(e.sampleRate)||48e3));if(this._noiseBuffer&&this._noiseBufferRate===t)return this._noiseBuffer;if(typeof e.createBuffer!="function")return null;try{let i=Math.floor(t*4),s=e.createBuffer(1,i,t),r=s.getChannelData(0),a=i0(12648430);for(let o=0;o<i;o++)r[o]=a()*2-1;return this._noiseBuffer=s,this._noiseBufferRate=t,s}catch{return null}}_playPluck(e,t,i,s,r={}){if(!t)return null;let{gain:a=.4,decay:o=1.2,attack:c=.006,partials:l=jm,pan:h=0,track:d=null}=r,u=e.currentTime,f=s<u?u+.002:s,g=Math.max(2e-4,a),_=e.createGain(),p=null;if(h&&typeof e.createStereoPanner=="function")try{p=e.createStereoPanner(),p.pan.value=Vs(h,-1,1),_.connect(p),p.connect(t)}catch{p=null,_.connect(t)}else _.connect(t);let m=Ld(_.gain,f,g,c,0,o),v=[],b=null;for(let[x,M]of l){let C=e.createOscillator();C.type="sine",C.frequency.setValueAtTime(Math.max(20,i*x),f);let A=e.createGain();A.gain.value=M,C.connect(A),A.connect(_),C.start(f),C.stop(m+.02),v.push(C,A),b=C}let y=!1,E=()=>{if(!y){y=!0,di(_),di(p);for(let x of v)di(x);d&&d.delete(T)}},T={env:_,panner:p,nodes:v,cleanup:E,fadeOut:(x,M=.25)=>{let C=Math.max(x,e.currentTime);try{e0(_.gain,C),_.gain.linearRampToValueAtTime(0,C+M)}catch{}let A=C+M+.04;for(let L of v)if(typeof L.stop=="function")try{L.stop(A)}catch{}}};return b&&(b.onended=E),d&&d.add(T),T}_playTone(e,t,i,s={}){if(!t)return null;let{freq:r=440,endFreq:a=null,type:o="sine",gain:c=.2,attack:l=.02,hold:h=.1,release:d=.3,pan:u=0,partials:f=null,glide:g=null}=s,_=e.currentTime,p=i<_?_+.002:i,m=Math.max(2e-4,c),v=e.createGain(),b=null;if(u&&typeof e.createStereoPanner=="function")try{b=e.createStereoPanner(),b.pan.value=Vs(u,-1,1),v.connect(b),b.connect(t)}catch{b=null,v.connect(t)}else v.connect(t);let y=Ld(v.gain,p,m,l,h,d),E=f&&f.length?f:[[1,1]],T=[],x=null;for(let[A,L]of E){let D=e.createOscillator();if(D.type=f?"sine":o,D.frequency.setValueAtTime(Math.max(20,r*A),p),a){let P=Math.max(.02,g??y-p);D.frequency.exponentialRampToValueAtTime(Math.max(20,a*A),Math.min(y+.02,p+P))}let O=e.createGain();O.gain.value=L,D.connect(O),O.connect(v),D.start(p),D.stop(y+.02),T.push(D,O),x=D}let M=!1,C=()=>{if(!M){M=!0,di(v),di(b);for(let A of T)di(A)}};return x&&(x.onended=C),{env:v,panner:b,nodes:T,cleanup:C}}_playNoise(e,t,i,s={}){if(!t)return null;let{gain:r=.2,attack:a=.02,hold:o=.1,release:c=.4,filter:l="bandpass",freq:h=1200,endFreq:d=null,settleFreq:u=null,q:f=.8,pan:g=0,offset:_=0,sweep:p=null}=s,m=this._getNoiseBuffer(e);if(!m||typeof e.createBufferSource!="function"||typeof e.createBiquadFilter!="function")return null;let v=e.currentTime,b=i<v?v+.002:i,y=Math.max(2e-4,r),E=e.createGain(),T=null;if(g&&typeof e.createStereoPanner=="function")try{T=e.createStereoPanner(),T.pan.value=Vs(g,-1,1),E.connect(T),T.connect(t)}catch{T=null,E.connect(t)}else E.connect(t);let x=Ld(E.gain,b,y,a,o,c),M=null,C=null;try{M=e.createBufferSource(),M.buffer=m,M.loop=!0;let P=M;if(C=e.createBiquadFilter(),C.type=l,C.Q.value=f,C.frequency.setValueAtTime(Math.max(20,h),b),d){let k=b+Math.min(x-b,Math.max(.05,p??Math.max(.003,a)+Math.max(0,o)));C.frequency.exponentialRampToValueAtTime(Math.max(20,d),k),u&&C.frequency.exponentialRampToValueAtTime(Math.max(20,u),x)}P.connect(C),P=C,P.connect(E)}catch{return di(C),di(M),di(E),di(T),null}let A=!1,L=()=>{A||(A=!0,di(E),di(T),di(C),di(M))};M.onended=L;let D=Number(m.duration)>0?m.duration:4,O=((Number(_)||0)%D+D)%D;return M.start(b,O),M.stop(x+.03),{env:E,panner:T,nodes:[C,M],cleanup:L}}};var yt=(n,e=document)=>e.querySelector(n),xM=(n,e=document)=>Array.from(e.querySelectorAll(n));function Fi(n,e,t){let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i}async function vM(n){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(n),!0}catch{}try{let e=document.createElement("textarea");e.value=n,e.setAttribute("readonly",""),e.style.position="fixed",e.style.opacity="0",e.style.pointerEvents="none",document.body.appendChild(e),e.select();let t=document.execCommand("copy");return e.remove(),t}catch{return!1}}var _h=class{constructor({data:e,onReset:t=()=>{},onHotspotActivate:i=()=>{},onWishStarActivate:s=()=>{}}){this.data=e,this.onReset=t,this.onHotspotActivate=i,this.onWishStarActivate=s,this.app=yt("#app"),this.cover=yt("#cover"),this.stageNote=yt("#stage-note"),this.whisper=yt("#whisper"),this.whisperText=yt("#whisper-text"),this.toastInner=yt("#toast-region"),this.wishStarLayer=yt("#wish-star-layer"),this.hotspotLayer=yt("#hotspots"),this.hintsDialog=yt("#hints-dialog"),this.wishDialog=yt("#wish-dialog"),this.letterDialog=yt("#letter-dialog"),this.cameraDialog=yt("#camera-dialog"),this.hintList=yt("#hint-list"),this.hintsTotal=yt("#hints-total-found"),this.hintsCount=yt("#hints-count"),this.wishInput=yt("#wish-input"),this.wishForm=yt("#wish-form"),this.wishError=yt("#wish-error"),this.wishCount=yt("#wish-count"),this.wishCopyBtn=yt("#wish-copy-btn"),this.dialogs=xM("dialog"),this.hotspotButtons=new Map,this._dialogCount=0,this._dialogTriggers=new Map,this._pendingWishTrigger=null,this._wishResolve=null,this._letterResolve=null,this._wishStar=null,this._progress=null,this._progressCount=0,this._wishCopyResetTimer=0,this._whisperQueue=[],this._whisperActive=!1,this._whisperTimer=0,this._whisperEpoch=0,this._enterResolve=null,this._entered=!1,this._resetArmed=!1,this._resetTimer=0,this._reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this._applyPersonalisation(),this._bindDialogs(),this._bindWishForm(),this._bindReset(),this._setInitialCoverState()}_applyPersonalisation(){let{to:e,from:t,isPersonalized:i}=this.data,s=(r,a)=>{let o=document.getElementById(r);o&&(o.textContent=a)};s("cover-to",e),s("brand-to",e),s("letter-to",e),s("letter-from",t),this.wishStarLayer?.setAttribute("aria-label","\u6211\u7684\u613F\u671B"),i&&(document.title=`Merry Christmas \xB7 \u7ED9${e}`)}_setInitialCoverState(){this.app.inert=!0,this.cover.hidden=!1,requestAnimationFrame(()=>{yt("#enter-btn")?.focus({preventScroll:!0})})}enterApp(){return this._entered?Promise.resolve():(this._entered=!0,new Promise(e=>{this._enterResolve=e,this.app.classList.add("is-entering"),this.cover.classList.add("is-leaving");let t=this._reduceMotion?60:950;window.setTimeout(()=>{this.cover.hidden=!0,this.cover.classList.remove("is-leaving"),this.app.classList.remove("is-entering"),this.app.classList.add("is-entered"),this.app.inert=!1,this._enterResolve&&(this._enterResolve(),this._enterResolve=null);let i=document.querySelector(".skip-link");i&&i.setAttribute("href","#dock"),yt("#gesture-btn")?.focus({preventScroll:!0}),window.setTimeout(()=>{this._reduceMotion||this.stageNote?.classList.add("is-hidden")},9e3)},t)}))}hideStageNote(){this.stageNote?.classList.add("is-hidden")}setReducedMotion(e){this._reduceMotion=!!e}_emitModalChange(){window.dispatchEvent(new CustomEvent("gift:modalchange",{detail:{open:this._dialogCount>0,count:this._dialogCount}}))}_onDialogOpened(){this._dialogCount+=1,this._emitModalChange()}_onDialogClosed(e){if(this._dialogCount>0&&(this._dialogCount-=1),this._emitModalChange(),e===this.wishDialog&&this._resolveWish(null),e===this.letterDialog&&this._resolveLetter(),e===this.hintsDialog){this._resetArmed=!1,window.clearTimeout(this._resetTimer);let i=yt("#reset-progress-btn");i&&(i.textContent="\u91CD\u65B0\u5F00\u59CB")}let t=this._dialogTriggers.get(e);this._dialogTriggers.delete(e),this._dialogCount===0&&(t&&t.isConnected&&typeof t.focus=="function"&&t.focus({preventScroll:!0}),this._pumpWhisper())}showDialog(e,t=null){if(!e||e.open)return;let i=document.activeElement,s=t&&typeof t.focus=="function"?t:i&&i!==document.body&&typeof i.focus=="function"?i:null;s?this._dialogTriggers.set(e,s):this._dialogTriggers.delete(e),e.showModal(),this._onDialogOpened()}closeDialog(e){!e||!e.open||e.close()}openCameraDialog(e=null){if(this.cameraDialog.open)return;let t=/MicroMessenger/i.test(navigator.userAgent),i=yt("#camera-inapp");i&&(i.hidden=!t),this.showDialog(this.cameraDialog,e)}openHints(e=null){this.hintsDialog.open||this.showDialog(this.hintsDialog,e)}_bindDialogs(){for(let e of this.dialogs)e.addEventListener("close",()=>this._onDialogClosed(e)),e.addEventListener("click",t=>{t.target===e&&e.close()});document.addEventListener("click",e=>{let t=e.target.closest?.("[data-close-dialog]");if(!t)return;let i=t.closest("dialog");i&&i.close()})}_openWishDialog(e="",t=null){this.wishInput.value=e,this.wishError.textContent="",this.wishCopyBtn.hidden=!e,this.wishCopyBtn.textContent="\u590D\u5236\u613F\u671B",this._syncWishCount(),this.showDialog(this.wishDialog,t),requestAnimationFrame(()=>{this.wishInput.focus({preventScroll:!0}),this.wishInput.setSelectionRange(this.wishInput.value.length,this.wishInput.value.length)})}requestWish(e=""){if(this.wishDialog.open)return Promise.resolve(null);this._wishResolve&&this._wishResolve(null);let t=document.activeElement,i=this._pendingWishTrigger||(t&&t!==document.body&&typeof t.focus=="function"?t:null);return this._pendingWishTrigger=null,new Promise(s=>{this._wishResolve=s,this._openWishDialog(e,i)})}_resolveWish(e){if(!this._wishResolve)return;let t=this._wishResolve;this._wishResolve=null,t(e)}_bindWishForm(){let e=this.wishInput;e.addEventListener("input",()=>{this._syncWishCount(),this.wishError.textContent="",this.wishCopyBtn.hidden=!e.value.trim()}),this.wishForm.addEventListener("submit",t=>{t.preventDefault();let i=js(e.value,$s.msg);if(!i){this.wishError.textContent="\u5199\u4E00\u53E5\u5C0F\u5C0F\u7684\u613F\u671B\u5427\u3002",e.focus();return}this._resolveWish(i),this.closeDialog(this.wishDialog)}),this.wishCopyBtn.addEventListener("click",async()=>{let t=js(e.value,$s.msg);if(!t)return;await vM(t)?(this.wishCopyBtn.textContent="\u5DF2\u590D\u5236",window.clearTimeout(this._wishCopyResetTimer),this._wishCopyResetTimer=window.setTimeout(()=>{this.wishCopyBtn.textContent="\u590D\u5236\u613F\u671B"},1600),this.toast(el.copied)):this.toast("\u6CA1\u80FD\u81EA\u52A8\u590D\u5236\uFF0C\u957F\u6309\u6587\u5B57\u624B\u52A8\u590D\u5236\u5427\u3002")})}_syncWishCount(){this.wishCount.textContent=String(Array.from(this.wishInput.value).length)}setWishStar(e){if(!e){this.clearWishStar();return}if(!this._wishStar){let t=Fi("button","wish-star");t.type="button",t.innerHTML=`
        <svg class="wish-star__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.4c.5 5.3 3.7 8.5 9.1 9.1-5.4.6-8.6 3.8-9.1 9.1-.5-5.3-3.7-8.5-9.1-9.1 5.4-.6 8.6-3.8 9.1-9.1Z" />
        </svg>
        <span class="wish-star__label">\u6211\u7684\u613F\u671B</span>`,t.addEventListener("click",()=>{this._pendingWishTrigger=t,this.onWishStarActivate()});let i=window.matchMedia("(max-width: 700px)").matches;t.style.left=i?"78%":"83%",t.style.top=i?"31%":"30%",this.wishStarLayer.appendChild(t),this._wishStar=t}this._wishStar.setAttribute("aria-label",`\u67E5\u770B\u6211\u7684\u613F\u671B\uFF1A${e}`),this._wishStar.title=e,this._wishStar.hidden=!1}clearWishStar(){this._wishStar&&(this._wishStar.remove(),this._wishStar=null)}openLetter(e){let t=yt("#letter-to"),i=yt("#letter-from"),s=yt("#letter-body");t&&(t.textContent=e.to),i&&(i.textContent=e.from),s.replaceChildren();for(let r of e.paragraphs){let a=Fi("p");r.split(`
`).forEach((c,l)=>{l&&a.appendChild(document.createElement("br")),a.appendChild(document.createTextNode(c))}),s.appendChild(a)}return this.letterDialog.open?Promise.resolve():new Promise(r=>{this._letterResolve=r,this.showDialog(this.letterDialog)})}_resolveLetter(){if(!this._letterResolve)return;let e=this._letterResolve;this._letterResolve=null,e()}updateProgress(e,t){this._progress=e,this._progressCount=t,this.hintsCount&&(this.hintsCount.textContent=`${t} / ${nn.length}`),this.hintsTotal&&(this.hintsTotal.textContent=String(t)),this._renderHints(),this._refreshHotspotLabels()}_renderHints(){if(!this.hintList)return;let e=this._progress||{found:{},balls:[],gifts:[]};this.hintList.replaceChildren(),nn.forEach((t,i)=>{let s=!!e.found[t.id],r=Fi("li",`hint${s?" is-found":""}`);r.dataset.egg=t.id;let a=Fi("span","hint__no",String(i+1).padStart(2,"0")),o=Fi("div","hint__main"),c=Fi("span","hint__name",s?t.title:"\uFF1F\uFF1F\uFF1F"),l=Fi("span","hint__riddle",t.hint);o.append(c,l);let h="";t.id==="balls"&&(h=`${e.balls.filter(Boolean).length} / 7`),t.id==="gifts"&&(h=`${e.gifts.filter(Boolean).length} / 3`),h&&!s&&o.appendChild(Fi("span","hint__extra",h));let d=Fi("span","hint__state");if(d.setAttribute("aria-hidden","true"),d.textContent=s?"\u2713":"",r.append(a,o,d),s){let u=Fi("span","sr-only","\u5DF2\u53D1\u73B0");r.appendChild(u)}else{let u=Fi("span","sr-only","\u5C1A\u672A\u53D1\u73B0\u7684\u5C0F\u79D8\u5BC6");r.appendChild(u)}this.hintList.appendChild(r)})}_bindReset(){let e=yt("#reset-progress-btn");e&&e.addEventListener("click",()=>{if(!this._resetArmed){this._resetArmed=!0,e.textContent="\u518D\u70B9\u4E00\u6B21\u786E\u8BA4",window.clearTimeout(this._resetTimer),this._resetTimer=window.setTimeout(()=>{this._resetArmed=!1,e.textContent="\u91CD\u65B0\u5F00\u59CB"},3e3);return}this._resetArmed=!1,window.clearTimeout(this._resetTimer),e.textContent="\u91CD\u65B0\u5F00\u59CB",this.onReset()})}showWhisper(e,{duration:t=4600}={}){e&&(this._whisperQueue.push({text:e,duration:t}),this._pumpWhisper())}_pumpWhisper(){if(this._whisperActive||this._dialogCount>0)return;let e=this._whisperQueue.shift();if(!e)return;this._whisperActive=!0;let t=this._whisperEpoch;this.whisperText.textContent=e.text,this.whisper.hidden=!1,this.whisper.offsetWidth,this.whisper.classList.add("is-visible"),window.clearTimeout(this._whisperTimer),this._whisperTimer=window.setTimeout(()=>{t===this._whisperEpoch&&(this.whisper.classList.remove("is-visible"),window.setTimeout(()=>{t===this._whisperEpoch&&(this.whisper.classList.contains("is-visible")||(this.whisper.hidden=!0),this._whisperQueue.length&&this._dialogCount===0?(this._whisperActive=!1,this._pumpWhisper()):this._whisperActive=!1)},this._reduceMotion?20:420))},e.duration)}clearWhispers(){this._whisperQueue=[],this._whisperEpoch+=1,this._whisperActive=!1,window.clearTimeout(this._whisperTimer),this.whisper.classList.remove("is-visible"),this.whisper.hidden=!0}toast(e,{duration:t=2600}={}){if(!e)return;let i=Fi("div","toast",e);for(this.toastInner.appendChild(i);this.toastInner.children.length>3;)this.toastInner.firstElementChild?.remove();window.setTimeout(()=>i.remove(),t)}initHotspots(e){if(this.hotspotLayer){this.hotspotLayer.replaceChildren(),this.hotspotButtons.clear();for(let t of e){let i=Fi("button","hotspot");i.type="button",i.dataset.id=t.id,i.textContent="",i.hidden=!t.visible,i.setAttribute("aria-label",this._labelFor(t.id,t.label)),i.dataset.label=this._labelFor(t.id,t.label),i.addEventListener("click",()=>{this.onHotspotActivate(t.id)}),this.hotspotButtons.set(t.id,i),this.hotspotLayer.appendChild(i)}this._refreshHotspotLabels()}}syncHotspots(e){for(let t of e){let i=this.hotspotButtons.get(t.id);i&&(t.visible||(i.hidden=!0),i.setAttribute("aria-label",this._labelFor(t.id,t.label)),i.dataset.label=this._labelFor(t.id,t.label))}}_labelFor(e,t){let i=this._progress;if(e.startsWith("ball-")){let s=Number(e.slice(5)),r=!!i?.balls?.[s];return`\u8BB8\u613F\u7403 ${s+1}${r?"\uFF0C\u5DF2\u70B9\u4EAE":""}`}if(e.startsWith("gift-")){let s=Number(e.slice(5)),r=!!i?.gifts?.[s];return`\u793C\u7269\u76D2 ${s+1}${r?"\uFF0C\u5DF2\u6253\u5F00":""}`}return t||e}_refreshHotspotLabels(){for(let[e,t]of this.hotspotButtons){let i=this._labelFor(e,t.dataset.label?.replace(/，已.*$/,""));t.setAttribute("aria-label",i),t.dataset.label=i}}updateHotspotPositions(e){for(let[t,i]of this.hotspotButtons){let s=e.getScreenPoint(t);if(!!!(s&&s.visible&&s.z>-1&&s.z<1)){i.hidden||(i.hidden=!0);continue}i.hidden&&(i.hidden=!1);let a=Math.round(s.x),o=Math.round(s.y);i.style.left=`${a}px`,i.style.top=`${o}px`}}};var vh=7,Oo=3,xh=Object.freeze(["rose","champagne","aurora"]),yM=Object.freeze({rose:"\u73AB\u7470",champagne:"\u9999\u69DF",aurora:"\u6781\u5149"}),a0=new Set(nn.map(n=>n.id)),vn=Object.freeze({hearts:1400,snow:2e3,lights:1300,circle:1600,aurora:1500,bell:2200,envelope:1200,envelopeHint:1500,ballReplay:1400,giftReplay:1800}),Lt=Object.freeze({gap:560,wish:3600,ball:3200,ballReplay:2800,gift:3400,giftFinal:4400,giftReplay:2800,giftFinalReplay:3600,heart:4200,snow:4200,lights:3600,circle:4800,aurora:4600,bell:3800,envelope:4800,finale:9e3}),bM=18e3,Dd=2600,MM=2e3,SM=8;function yn(){let n=Number(globalThis.innerWidth)||1280,e=Number(globalThis.innerHeight)||800;return{width:n,height:e}}function Nd(n){let e=n&&typeof n=="object"?n:{},t=e.found&&typeof e.found=="object"?e.found:{},i={};for(let s of a0)t[s]===!0&&(i[s]=!0);return{found:i,balls:Array.from({length:vh},(s,r)=>Array.isArray(e.balls)&&e.balls[r]===!0),gifts:Array.from({length:Oo},(s,r)=>Array.isArray(e.gifts)&&e.gifts[r]===!0)}}var yh=class{constructor({scene:e,view:t,ui:i,fx:s,audio:r,store:a,data:o,reducedMotion:c=!1,onError:l=null}={}){this.scene=e||null,this.view=t||null,this.ui=i||null,this.fx=s||null,this.audio=r||null,this.store=a||null,this.data=o&&typeof o=="object"?o:{},this.reducedMotion=!!c,this.onError=typeof l=="function"?l:null,this.paletteIndex=0,this.progress=Nd(null),this.lastError=null,this._cooldowns=new Map,this._timers=new Set,this._whisperQueue=[],this._whisperActive=null,this._whisperTimer=null,this._envelopeUnlocked=!1,this._envelopeRevealed=!1,this._revealTimer=null,this._auroraActive=!1,this._auroraTimer=null,this._finaleScheduled=!1,this._finaleShown=!1,this._wishPending=!1,this._letterPending=!1,this._generation=0,this.restore()}get foundCount(){return this._safeCount()}get envelopeUnlocked(){return this._envelopeUnlocked}restore(){this.progress=Nd(this._safe(()=>this.store?.loadProgress?.()));for(let s=0;s<vh;s+=1)this.progress.balls[s]&&this._safe(()=>this.scene?.setBallFound?.(s,!0));for(let s=0;s<Oo;s+=1)this.progress.gifts[s]&&this._safe(()=>this.scene?.setGiftOpen?.(s,!0));let e=this._allBallsFound();this._envelopeUnlocked=e,this._envelopeRevealed=e,this._safe(()=>this.scene?.setEnvelopeVisible?.(e));let t=this._safe(()=>this.store?.loadWish?.());t&&this._safe(()=>this.ui?.setWishStar?.(t)),this._applyPalette(0);let i=this._safeCount();return this._syncProgress(i),i>=nn.length&&(this._finaleShown=!0),this.progress}async trigger(e){return this._dispatch(e)}async triggerAction(e){return this._dispatch(e)}markFound(e,t={}){return typeof e!="string"||!a0.has(e)||this.progress.found[e]===!0?!1:(this.progress.found[e]=!0,this._commit()>=nn.length&&this._celebrateFinale({delay:Number.isFinite(t?.finaleDelay)?t.finaleDelay:Dd,duration:Number.isFinite(t?.finaleDuration)?t.finaleDuration:Lt.finale}),!0)}reset(){return this._generation+=1,this._clearWhispers(),this._clearAurora(),this._clearAllTimers(),this._safe(()=>this.store?.resetRecipient?.()),this.progress=Nd(this._safe(()=>this.store?.loadProgress?.())),this._safe(()=>this.scene?.resetVisuals?.()),this._safe(()=>this.scene?.setEnvelopeVisible?.(!1)),this._safe(()=>this.view?.resetCircleExploration?.()),this._envelopeUnlocked=!1,this._envelopeRevealed=!1,this._revealTimer=null,this._finaleScheduled=!1,this._finaleShown=!1,this._cooldowns.clear(),this._applyPalette(0),this._safe(()=>this.ui?.clearWishStar?.()),this._safe(()=>this.ui?.clearWhispers?.()),this._safe(()=>this.ui?.updateProgress?.(this.progress,0)),this._safe(()=>this.audio?.uiClick?.()),this._safe(()=>this.ui?.toast?.("\u5DF2\u7ECF\u91CD\u65B0\u5F00\u59CB\u4E86\u3002")),this.progress}say(e,t={}){return this._say(e,t)}setReducedMotion(e){this.reducedMotion=!!e}dispose(){this._generation+=1,this._clearWhispers(),this._clearAurora(),this._clearAllTimers(),this._finaleScheduled=!1}async _dispatch(e){if(typeof e!="string")return!1;let t=e.trim();if(!t)return!1;this._unlockAudio();try{let i=/^ball-([0-6])$/.exec(t);if(i)return this._handleBall(Number(i[1]));let s=/^gift-([0-2])$/.exec(t);if(s)return this._handleGift(Number(s[1]));switch(t){case"star":return await this._handleStar();case"heart":case"hearts":return this._handleHearts();case"globe":case"snow":return this._handleSnow();case"light":case"lights":return this._handleLight();case"circle":return this._handleCircle();case"aurora":return this._handleAurora();case"bell":return this._handleBell();case"envelope":return await this._handleEnvelope();default:return!1}}catch(i){return this._noteError(i),!1}}async _handleStar(){if(this._wishPending||typeof this.ui?.requestWish!="function")return!1;this._wishPending=!0;let e=this._generation,t=null;try{let h=this._safe(()=>this.store?.loadWish?.())||"";t=await this.ui.requestWish(h)}catch(h){return this._noteError(h),e===this._generation&&this._safe(()=>this.ui?.toast?.("\u661F\u661F\u521A\u521A\u8D70\u795E\u4E86\uFF0C\u518D\u8BD5\u4E00\u6B21\u597D\u5417\uFF1F")),!1}finally{this._wishPending=!1}if(e!==this._generation||typeof t!="string"||!t.trim())return!1;let i=this._safe(()=>this.store?.saveWish?.(t));if(!i)return!1;this._safe(()=>this.ui?.setWishStar?.(i)),this.markFound("wish"),this._safe(()=>this.audio?.wish?.());let{width:s,height:r}=yn(),a=s<=700,o={x:s*(a?.78:.83)+16,y:r*(a?.31:.3)+16},c={x:s*.1,y:r*.14},l={x:s*(a?.64:.72),y:r*(a?.27:.26)};return this._safe(()=>this.fx?.shootingStar?.({fromX:c.x,fromY:c.y,toX:l.x,toY:l.y})),this._safe(()=>this.fx?.stardust?.({x:o.x,y:o.y,count:18})),this._say(el.short,{duration:Lt.wish}),!0}_handleBall(e){if(!Number.isInteger(e)||e<0||e>=vh)return!1;let t=`ball-${e}`,i=`ballReplay-${e}`;if(this.progress.balls[e]===!0){if(!this._allow(i,vn.ballReplay))return!1;this._safe(()=>this.audio?.uiClick?.());let r=this._screenPoint(t,null);return r&&this._safe(()=>this.fx?.sparkles?.({x:r.x,y:r.y,count:8,color:"gold"})),this._say(Wh[e],{duration:Lt.ballReplay}),!0}if(this.progress.balls[e]=!0,this._cooldowns.set(i,this._now()),this._safe(()=>this.scene?.setBallFound?.(e,!0)),this._safe(()=>this.audio?.chime?.(e)),this._say(Wh[e],{duration:Lt.ball}),this._allBallsFound()){let r=!this._envelopeUnlocked;this._envelopeUnlocked=!0,this.markFound("balls")||this._commit(),r&&(this._say(Tn.envelope,{duration:Lt.envelope,onShow:()=>this._revealEnvelope(),important:!0}),this._revealTimer=this._setTimer(()=>{this._revealTimer=null,this._revealEnvelope()},Lt.ball+Lt.gap))}else this._commit();return!0}_handleGift(e){if(!Number.isInteger(e)||e<0||e>=Oo)return!1;let t=`gift-${e}`,i=`giftReplay-${e}`,s=e===Oo-1;this._safe(()=>this.scene?.setGiftOpen?.(e,!0));let{width:r,height:a}=yn(),o=this._screenPoint(t,{x:r*.5,y:a*.68});if(this.progress.gifts[e]===!0)return this._allow(i,vn.giftReplay)?(this._safe(()=>this.audio?.uiClick?.()),o&&this._safe(()=>this.fx?.sparkles?.({x:o.x,y:o.y,count:10,color:"ivory"})),this._say(this._giftLine(e),{duration:s?Lt.giftFinalReplay:Lt.giftReplay}),!0):!1;this.progress.gifts[e]=!0,this._cooldowns.set(i,this._now());let c=this.progress.gifts.every(Boolean);return this._say(this._giftLine(e),{duration:s?Lt.giftFinal:Lt.gift}),this._safe(()=>this.audio?.sparkle?.()),o&&this._safe(()=>this.fx?.confetti?.({x:o.x,y:o.y,count:c?32:24})),c?this.markFound("gifts")||this._commit():this._commit(),!0}_handleHearts(){if(!this._allow("hearts",vn.hearts))return!1;let e=this.markFound("hearts"),{width:t,height:i}=yn(),s=this._screenPoint("heart",{x:t*.5,y:i*.52});return this._safe(()=>this.audio?.heart?.()),this._safe(()=>this.fx?.hearts?.({x:s.x,y:s.y,count:14,spread:92})),e&&this._safe(()=>this.fx?.firework?.({x:s.x,y:Math.max(72,s.y-34),count:40,heart:!0})),this._say(Tn.hearts,{duration:Lt.heart}),!0}_handleSnow(){return this._allow("snow",vn.snow)?(this.markFound("snow"),this._safe(()=>this.scene?.triggerSnowstorm?.()),this.reducedMotion||this._safe(()=>this.view?.shake?.(.55)),this._safe(()=>this.audio?.storm?.()),this._say(Tn.snow,{duration:Lt.snow}),!0):!1}_handleLight(){if(!this._allow("lights",vn.lights))return!1;if(this._applyPalette(this.paletteIndex+1),this.markFound("lights"))this._safe(()=>this.audio?.sparkle?.()),this._say(Tn.lights,{duration:Lt.lights});else if(this._safe(()=>this.audio?.uiClick?.()),!this._whisperActive){let t=yM[xh[this.paletteIndex]]||xh[this.paletteIndex];this._safe(()=>this.ui?.toast?.(`\u706F\u5149\u6362\u6210\u4E86\u300C${t}\u300D\u3002`))}return!0}_handleCircle(){if(!this._allow("circle",vn.circle))return!1;this.markFound("circle");let{width:e,height:t}=yn(),i=this._screenPoint("star",{x:e*.5,y:t*.18});return this._safe(()=>this.scene?.triggerCrownFlash?.()),this._safe(()=>this.audio?.sparkle?.()),i&&(this._safe(()=>this.fx?.firework?.({x:i.x,y:i.y,count:36})),this._safe(()=>this.fx?.sparkles?.({x:i.x,y:i.y,count:16,color:"gold"}))),this._say(Tn.circle,{duration:Lt.circle}),!0}_handleAurora(){if(!this._allow("aurora",vn.aurora))return!1;let e=this._auroraActive;this.markFound("aurora"),this._activateAurora();let{width:t,height:i}=yn(),s=this._screenPoint("star",{x:t*.5,y:i*.18});return s&&this._safe(()=>this.fx?.stardust?.({x:s.x,y:s.y,count:26})),e?this._safe(()=>this.audio?.sparkle?.()):(this._safe(()=>this.audio?.wish?.()),this._say(Tn.aurora,{duration:Lt.aurora})),!0}_handleBell(){if(!this._allow("bell",vn.bell))return!1;this.markFound("bell");let{width:e,height:t}=yn(),i=this._screenPoint("star",{x:e*.5,y:t*.18}),s=this._screenPoint("bell",null)||i||{x:e*.5,y:t*.55};return this._safe(()=>this.scene?.triggerDance?.(7)),this._safe(()=>this.audio?.bell?.()),this._safe(()=>this.fx?.stardust?.({x:s.x,y:s.y,count:20})),this._say(Tn.bell,{duration:Lt.bell}),!0}async _handleEnvelope(){if(!this._envelopeUnlocked||!this._allBallsFound())return this._allow("envelopeHint",vn.envelopeHint)&&this._safe(()=>this.ui?.toast?.("\u5148\u8BA9\u4E03\u9897\u8BB8\u613F\u7403\u90FD\u4EAE\u8D77\u6765\u5427\u3002")),!1;if(this._letterPending||!this._allow("envelope",vn.envelope)||typeof this.ui?.openLetter!="function")return!1;let e=this._generation,t=mf({to:this.data?.to,from:this.data?.from,msg:this.data?.msg});this._letterPending=!0,this._safe(()=>this.audio?.letter?.());try{await this.ui.openLetter(t)}catch(a){return this._noteError(a),e===this._generation&&this._safe(()=>this.ui?.toast?.("\u4FE1\u6682\u65F6\u6253\u4E0D\u5F00\uFF0C\u518D\u8BD5\u4E00\u6B21\u597D\u5417\uFF1F")),!1}finally{this._letterPending=!1}if(e!==this._generation)return!1;this.markFound("letter",{finaleDelay:MM,finaleDuration:Lt.finale});let{width:i,height:s}=yn(),r=this._screenPoint("envelope",{x:i*.5,y:s*.66});return r&&this._safe(()=>this.fx?.stardust?.({x:r.x,y:r.y,count:16})),!0}_giftLine(e){let t=df[e]||"";if(e!==Oo-1)return t;let i=gf(this.data?.from);return t?`${t}${i}`:i}_revealEnvelope(){if(this._envelopeRevealed)return;this._envelopeRevealed=!0,this._revealTimer!=null&&(this._clearTimer(this._revealTimer),this._revealTimer=null),this._safe(()=>this.scene?.setEnvelopeVisible?.(!0)),this._safe(()=>this.audio?.sparkle?.());let{width:e,height:t}=yn(),i=this._screenPoint("envelope",{x:e*.5,y:t*.66});i&&this._safe(()=>this.fx?.sparkles?.({x:i.x,y:i.y,count:22,color:"champagne"}))}_allBallsFound(){return this.progress.balls.length===vh&&this.progress.balls.every(Boolean)}_applyPalette(e){let t=xh.length,s=((Number.isFinite(e)?Math.trunc(e):0)%t+t)%t;this.paletteIndex=s;let r=xh[s];this._safe(()=>this.scene?.setPalette?.(s));try{let a=globalThis.document?.documentElement;a?.dataset&&(a.dataset.palette=r)}catch(a){this._noteError(a)}return r}_activateAurora(){this._auroraActive=!0,this._setAuroraClass(!0),this._safe(()=>this.scene?.setGoldSnow?.(!0)),this._auroraTimer!=null&&this._clearTimer(this._auroraTimer),this._auroraTimer=this._setTimer(()=>{this._auroraTimer=null,this._deactivateAurora()},bM)}_deactivateAurora(){this._auroraActive=!1,this._setAuroraClass(!1),this._safe(()=>this.scene?.setGoldSnow?.(!1))}_clearAurora(){this._auroraTimer!=null&&(this._clearTimer(this._auroraTimer),this._auroraTimer=null),this._deactivateAurora()}_setAuroraClass(e){try{let t=globalThis.document?.getElementById?.("aurora");if(!t?.classList)return;e?t.classList.add("is-active"):t.classList.remove("is-active")}catch(t){this._noteError(t)}}_persist(){this._safe(()=>this.store?.saveProgress?.(this.progress))}_syncProgress(e){let t=typeof e=="number"?e:this._safeCount();this._safe(()=>this.ui?.updateProgress?.(this.progress,t))}_commit(){this._persist();let e=this._safeCount();return this._syncProgress(e),e}_safeCount(){try{return Number(this.store?.countFound?.(this.progress))||0}catch(e){return this._noteError(e),0}}_celebrateFinale({delay:e=Dd,duration:t=Lt.finale}={}){if(this._finaleShown||this._finaleScheduled)return;this._finaleScheduled=!0;let i=Number.isFinite(e)?Math.max(0,e):Dd;this._setTimer(()=>{if(this._finaleScheduled=!1,this._finaleShown)return;this._finaleShown=!0,this._safe(()=>this.audio?.sparkle?.());let{width:s,height:r}=yn(),a=this._screenPoint("star",{x:s*.5,y:r*.18});a&&this._safe(()=>this.fx?.stardust?.({x:a.x,y:a.y,count:24})),this._say(Tn.finale,{duration:Number.isFinite(t)?t:Lt.finale,gap:400,important:!0})},i)}_say(e,{duration:t=Lt.ball,gap:i=Lt.gap,onShow:s=null,important:r=!1}={}){let a=typeof e=="string"?e.trim():"";if(!a||this._isWhisperPending(a))return!1;let o={text:a,duration:Math.max(1200,Number.isFinite(t)?t:Lt.ball),gap:Math.max(0,Number.isFinite(i)?i:Lt.gap),onShow:typeof s=="function"?s:null,important:!!r};if(!this._whisperActive)return this._startWhisper(o),!0;if(this._whisperQueue.length>=SM){let c=this._whisperQueue.findIndex(l=>!l.important);if(c>=0)this._whisperQueue.splice(c,1);else if(!o.important)return!1}return this._whisperQueue.push(o),!0}_isWhisperPending(e){return this._whisperActive?.text===e?!0:this._whisperQueue.some(t=>t.text===e)}_startWhisper(e){this._whisperActive=e,e.onShow&&this._safe(e.onShow),this._safe(()=>this.ui?.showWhisper?.(e.text,{duration:e.duration})),this._whisperTimer=this._setTimer(()=>{this._whisperTimer=null;let t=this._whisperQueue.shift();t?this._startWhisper(t):this._whisperActive=null},e.duration+e.gap)}_clearWhispers(){this._whisperTimer!=null&&(this._clearTimer(this._whisperTimer),this._whisperTimer=null),this._whisperQueue=[],this._whisperActive=null}_screenPoint(e,t=null,i=80){let s=null;try{s=this.scene?.getScreenPoint?.(e)??null}catch(r){this._noteError(r)}if(s&&Number.isFinite(s.x)&&Number.isFinite(s.y)&&s.visible!==!1){let{width:r,height:a}=yn();if(s.x>=-i&&s.x<=r+i&&s.y>=-i&&s.y<=a+i)return{x:s.x,y:s.y}}return t?{...t}:null}_allow(e,t){let i=this._now(),s=this._cooldowns.get(e);return typeof s=="number"&&i-s<t?!1:(this._cooldowns.set(e,i),!0)}_now(){let e=globalThis.performance;return e&&typeof e.now=="function"?e.now():Date.now()}_unlockAudio(){try{let e=this.audio?.unlock?.();e&&typeof e.catch=="function"&&e.catch(t=>this._noteError(t))}catch(e){this._noteError(e)}}_setTimer(e,t){let i=setTimeout(()=>{this._timers.delete(i);try{e()}catch(s){this._noteError(s)}},Math.max(0,t));return this._timers.add(i),i}_clearTimer(e){e!=null&&(clearTimeout(e),this._timers.delete(e))}_clearAllTimers(){for(let e of this._timers)clearTimeout(e);this._timers.clear()}_safe(e){try{return e()}catch(t){this._noteError(t);return}}_noteError(e){if(e&&(this.lastError=e,this.onError))try{this.onError(e)}catch{}}};var wM=1.3333333333333333,bh=21,TM=30,EM=1e3/TM,AM=10,RM=3,CM=6e4,PM=3e4,o0=1e4,IM=3e3,LM=8373440,DM="./assets/gesture/vision_bundle.mjs",NM="./assets/gesture/wasm",l0="./assets/gesture/gesture_recognizer.task",FM="rgba(232, 188, 118, 0.20)",UM="rgba(255, 236, 205, 0.88)",OM="rgba(232, 188, 118, 0.28)",BM="#fff1e6",kM="#ffd3e3",zM="#ffe6c2",HM=new Set([4,8,12,16,20]),c0=Object.freeze([[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]].map(n=>Object.freeze(n))),De=Object.freeze({UNSUPPORTED:"unsupported",INSECURE:"insecure",PERMISSION:"permission",NOTFOUND:"notfound",BUSY:"busy",MODEL:"model",ABORTED:"aborted",UNKNOWN:"unknown"}),u0=new Set(Object.values(De)),Fd=Object.freeze({unsupported:"Gesture mode is not supported in this browser.",insecure:"Camera access requires a secure (HTTPS) page.",permission:"Camera permission was denied or blocked by the browser.",notfound:"No usable camera was found on this device.",busy:"The camera is busy or could not be started. Close other apps using it and try again.",model:"The gesture tracking model could not be loaded.",aborted:"Gesture initialization was cancelled.",unknown:"Gesture mode could not be started."}),GM=Object.freeze({NotAllowedError:"permission",PermissionDeniedError:"permission",NotFoundError:"notfound",DevicesNotFoundError:"notfound",OverconstrainedError:"notfound",ConstraintNotSatisfiedError:"notfound",NotReadableError:"busy",TrackStartError:"busy",AbortError:"aborted",SecurityError:"insecure",NotSupportedError:"unsupported",TypeError:"unsupported"}),Mh=Object.freeze({onFrame:null,onProgress:null,onStatus:null});function Sh(){return typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now()}function wh(n){let e="http://localhost/";return typeof document<"u"&&document&&typeof document.baseURI=="string"&&document.baseURI?e=document.baseURI:typeof location<"u"&&location&&typeof location.href=="string"&&location.href&&(e=location.href),new URL(n,e).href}function Ue(n,e,t){let i=u0.has(n)?n:De.UNKNOWN,s=new Error(e||Fd[i]||Fd.unknown);if(s.name="GestureServiceError",s.code=i,t!==void 0)try{s.cause=t}catch{}return s}function Vn(n){return!!n&&typeof n=="object"&&typeof n.code=="string"&&u0.has(n.code)}function Th(n){if(Vn(n))return n;let e=n&&typeof n.name=="string"?n.name:"",t=GM[e]||De.UNKNOWN,i=t===De.UNKNOWN?"Camera access failed. Please try again.":Fd[t];return Ue(t,i,n)}function Bo(n){if(Vn(n))return n;let e=n&&typeof n.name=="string"?n.name:"";return e==="AbortError"?Ue(De.ABORTED,"The camera preview was interrupted.",n):e==="NotReadableError"||e==="TrackStartError"?Ue(De.BUSY,"The camera preview could not read the camera stream.",n):Ue(De.UNKNOWN,"The camera preview could not be started.",n)}function h0(){if(typeof AbortController=="function")return new AbortController;let n=new Set,e={aborted:!1,addEventListener(t,i){t==="abort"&&n.add(i)},removeEventListener(t,i){t==="abort"&&n.delete(i)}};return{signal:e,abort(){if(!e.aborted){e.aborted=!0;for(let t of Array.from(n))try{t()}catch{}n.clear()}}}}function Eh(n){if(!n)return;let e=[];try{typeof n.getTracks=="function"?e=n.getTracks()||[]:(typeof n.getVideoTracks=="function"&&(e=e.concat(n.getVideoTracks()||[])),typeof n.getAudioTracks=="function"&&(e=e.concat(n.getAudioTracks()||[])))}catch{e=[]}for(let t of e)try{t.stop()}catch{}}function jr(n,e){if(typeof n=="function")try{let t=n(e);t&&typeof t.then=="function"&&t.then(void 0,()=>{})}catch{}}function VM(n,e){let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}function Qr(n,e={}){let{signal:t=null,timeoutMs:i=0,timeoutError:s=null,abortError:r=null,onLate:a=null}=e;return new Promise((o,c)=>{let l=!1,h=null,d=!1,u=()=>{if(h!==null&&(clearTimeout(h),h=null),t&&typeof t.removeEventListener=="function")try{t.removeEventListener("abort",_)}catch{}},f=()=>{d||typeof a!="function"||(d=!0,Promise.resolve(n).then(p=>{try{a(p)}catch{}},()=>{}))},g=(p,m)=>{l||(l=!0,u(),p?o(m):c(m))},_=()=>{f(),g(!1,r||Ue(De.ABORTED,"The operation was cancelled."))};if(t){if(t.aborted){f(),g(!1,r||Ue(De.ABORTED,"The operation was cancelled."));return}typeof t.addEventListener=="function"&&t.addEventListener("abort",_,{once:!0})}i>0&&Number.isFinite(i)&&(h=setTimeout(()=>{f(),g(!1,s||Ue(De.UNKNOWN,"The operation timed out."))},Math.max(1,i))),Promise.resolve(n).then(p=>{l||g(!0,p)},p=>{l||g(!1,p)})})}var Ah=class{constructor({video:e=null,overlay:t=null}={}){this._video=e,this._overlay=t,this._state="idle",this._generation=0,this._enablePromise=null,this._sessionAbort=null,this._callbacks={...Mh},this._visionModule=null,this._visionModulePromise=null,this._modelBytes=null,this._modelBytesPromise=null,this._recognizer=null,this._recognizerPromise=null,this._recognizerDelegate=null,this._preferCpu=!1,this._stream=null,this._track=null,this._trackEndedHandler=null,this._loopGen=null,this._loopActive=!1,this._loopScheduled=!1,this._loopTimerId=null,this._loopTimerKind=null,this._boundTick=i=>this._tick(i),this._pageHideAttached=!1,this._boundPageHide=()=>{try{this.disable()}catch{}},this._inferring=!1,this._lastInferenceAt=0,this._lastTimestamp=0,this._inferenceErrors=0,this._noHandFrames=0,this._status=null,this._stage=null,this._overlayCtx=null,this._overlayCtxFailed=!1,this._overlayDrawn=!1}get active(){return this._state==="ready"||this._state==="paused"}get ready(){return this._state==="ready"&&this._loopActive}get state(){return this._state}get delegate(){return this._recognizerDelegate}async enable(e={}){let t=this._mergeCallbacks(e);if(this._state==="starting"&&this._enablePromise)return this._enablePromise;if(this._enablePromise)try{await this._enablePromise}catch{}if(this._state==="starting"&&this._enablePromise)return this._enablePromise;if(this._state==="ready"){t&&this._emitStatusCurrent({type:"ready"});return}if(this._state==="paused"){await this.resume();return}let i=++this._generation;this._state="starting",this._sessionAbort=h0(),this._attachPageHide(),this._resetOverlaySize(),this._clearOverlay(!0),this._overlayCtxFailed=!1;let s=Promise.resolve().then(()=>this._runEnable(i)).then(()=>(this._enablePromise===s&&(this._enablePromise=null),this));return s.then(void 0,()=>{this._enablePromise===s&&(this._enablePromise=null)}),this._enablePromise=s,s}async pause(){if(this._state!=="ready")return;this._cancelLoop(),this._clearOverlay(!0);let e=this._video;if(e)try{e.pause()}catch{}this._inferring=!1,this._status=null,this._noHandFrames=0,this._state="paused"}async resume(){if(this._state!=="paused")return;let e=this._generation,t=this._sessionAbort?this._sessionAbort.signal:null,i=this._track,s=this._stream;if(!s||!i||i.readyState==="ended"||s.active===!1){let a=Ue(De.BUSY,"The camera is no longer available. Please reopen gesture mode.");throw this._failCurrentSession(a),a}try{let a=this._video;if(!a)throw Ue(De.BUSY,"The camera preview is not available.");a.muted=!0,a.playsInline=!0;let o;try{o=a.play()}catch(c){throw Bo(c)}if(o&&typeof o.then=="function")try{await Qr(o,{signal:t,timeoutMs:o0,timeoutError:Ue(De.BUSY,"The camera preview did not start in time."),abortError:Ue(De.ABORTED,"Gesture resume was cancelled.")})}catch(c){throw Vn(c)?c:Bo(c)}if(e!==this._generation)throw Ue(De.ABORTED,"Gesture resume was cancelled.");if(i.readyState==="ended")throw Ue(De.BUSY,"The camera is no longer available. Please reopen gesture mode.");this._inferring=!1,this._inferenceErrors=0,this._noHandFrames=0,this._lastInferenceAt=0,this._status="ready",this._state="ready",this._startLoop(e),this._emitStatus(e,{type:"ready"})}catch(a){if(e!==this._generation)throw Ue(De.ABORTED,"Gesture resume was cancelled.");let o=Vn(a)?a:Bo(a);throw this._failCurrentSession(o),o}}disable(){let e=this._state!=="idle"||this._stream!==null||this._loopActive,t=this._callbacks,i=this._sessionAbort;if(this._sessionAbort=null,this._generation++,this._modelBytesPromise=null,i)try{i.abort()}catch{}this._teardown(),this._callbacks={...Mh},e&&jr(t&&t.onStatus,{type:"stopped"})}_mergeCallbacks(e){let t=e&&typeof e=="object"?e:{},i=this._callbacks||Mh,s={onFrame:typeof t.onFrame=="function"?t.onFrame:i.onFrame||null,onProgress:typeof t.onProgress=="function"?t.onProgress:i.onProgress||null,onStatus:typeof t.onStatus=="function"?t.onStatus:i.onStatus||null};return this._callbacks=s,s.onFrame!==i.onFrame||s.onProgress!==i.onProgress||s.onStatus!==i.onStatus}_emitFrame(e,t){e===this._generation&&jr(this._callbacks&&this._callbacks.onFrame,t)}_emitProgress(e,t){e===this._generation&&jr(this._callbacks&&this._callbacks.onProgress,t)}_emitStatus(e,t){e===this._generation&&jr(this._callbacks&&this._callbacks.onStatus,t)}_emitStatusCurrent(e){jr(this._callbacks&&this._callbacks.onStatus,e)}_ensureCurrent(e){if(e!==this._generation)throw Ue(De.ABORTED,"Gesture initialization was cancelled.")}_remainingModelMs(e){let t=e-Sh();if(t<=0)throw Ue(De.MODEL,"Loading the hand model timed out.");return t}_checkEnvironment(){if(typeof window>"u"||typeof document>"u"||!this._video)throw Ue(De.UNSUPPORTED,"Gesture mode is not available in this environment.");if(window.isSecureContext===!1)throw Ue(De.INSECURE,"Camera access requires a secure (HTTPS) page.");let e=typeof navigator<"u"?navigator:null,t=e&&e.mediaDevices;if(!t||typeof t.getUserMedia!="function"){let i=typeof location<"u"?location:null,s=!!i&&i.protocol==="http:"&&!/^(localhost|127\.0\.0\.1|\[::1\])$/i.test(i.hostname||"");throw window.isSecureContext===void 0&&s?Ue(De.INSECURE,"Camera access requires a secure (HTTPS) page."):Ue(De.UNSUPPORTED,"This browser does not support camera access.")}if(typeof WebAssembly>"u")throw Ue(De.UNSUPPORTED,"This browser does not support WebAssembly, which gesture tracking needs.")}_attachPageHide(){if(!this._pageHideAttached&&typeof window<"u"&&typeof window.addEventListener=="function")try{window.addEventListener("pagehide",this._boundPageHide),this._pageHideAttached=!0}catch{}}_detachPageHide(){if(this._pageHideAttached&&(this._pageHideAttached=!1,typeof window<"u"&&typeof window.removeEventListener=="function"))try{window.removeEventListener("pagehide",this._boundPageHide)}catch{}}async _runEnable(e){let t=this._sessionAbort,i=t?t.signal:null,s=Sh()+CM;try{this._ensureCurrent(e),this._stage="environment",this._checkEnvironment(),this._ensureCurrent(e),this._stage="model",this._emitProgress(e,{phase:"model",progress:.02,label:"Loading gesture engine\u2026"}),this._ensureCurrent(e);let r=await this._loadVisionModule(e,i,this._remainingModelMs(s));this._ensureCurrent(e),this._emitProgress(e,{phase:"model",progress:.12,label:"Loading hand tracking model\u2026"}),this._ensureCurrent(e);let a=await this._loadModelBytes(e,i,this._remainingModelMs(s));this._ensureCurrent(e),this._emitProgress(e,{phase:"model",progress:.78,label:"Preparing hand tracking\u2026"}),this._ensureCurrent(e),await this._getRecognizer(e,r,a,i,this._remainingModelMs(s)),this._ensureCurrent(e),this._emitProgress(e,{phase:"model",progress:1,label:"Hand tracking ready"}),this._ensureCurrent(e),this._stage="camera",this._emitProgress(e,{phase:"camera",progress:.05,label:"Requesting camera permission\u2026"}),this._ensureCurrent(e),await this._openCamera(e),this._ensureCurrent(e),this._emitProgress(e,{phase:"camera",progress:1,label:"Camera ready"}),this._ensureCurrent(e),this._inferring=!1,this._inferenceErrors=0,this._noHandFrames=0,this._lastInferenceAt=0,this._status="ready",this._state="ready",this._stage=null,this._startLoop(e),this._emitStatus(e,{type:"ready"}),this._ensureCurrent(e)}catch(r){if(e!==this._generation)throw Ue(De.ABORTED,"Gesture initialization was cancelled.");let a=this._normalizeEnableError(r);throw this._failCurrentSession(a),a}}_normalizeEnableError(e){return Vn(e)?e:this._stage==="model"?Ue(De.MODEL,"The hand tracking model could not be loaded.",e):this._stage==="camera"?Th(e):Ue(De.UNKNOWN,"Gesture mode could not be started.",e)}async _loadVisionModule(e,t,i){if(this._visionModule)return this._visionModule;let s=this._visionModulePromise;if(!s){s=(async()=>{let a;try{a=wh(DM)}catch(c){throw Ue(De.MODEL,"The gesture engine URL could not be resolved.",c)}let o;try{o=await import(a)}catch(c){throw Ue(De.MODEL,"The gesture engine could not be loaded.",c)}if(!o||typeof o.GestureRecognizer!="function"||!o.FilesetResolver)throw Ue(De.MODEL,"The gesture engine is missing required exports.");return this._visionModule=o,o})(),this._visionModulePromise=s;let r=()=>{this._visionModulePromise===s&&(this._visionModulePromise=null)};s.then(r,r)}return Qr(s,{signal:t,timeoutMs:i,timeoutError:Ue(De.MODEL,"Loading the gesture engine timed out."),abortError:Ue(De.ABORTED,"Gesture initialization was cancelled.")})}async _loadModelBytes(e,t,i){if(this._modelBytes)return this._emitProgress(e,{phase:"model",progress:.3,label:"Hand model ready"}),this._modelBytes;let s=this._modelBytesPromise;if(!s){s=this._fetchModelBytes(e,t,i),this._modelBytesPromise=s;let r=()=>{this._modelBytesPromise===s&&(this._modelBytesPromise=null)};s.then(r,r)}return Qr(s,{signal:t,timeoutMs:i+100,timeoutError:Ue(De.MODEL,"Loading the hand model timed out."),abortError:Ue(De.ABORTED,"Gesture initialization was cancelled.")})}async _fetchModelBytes(e,t,i){let s;try{s=wh(l0)}catch{return null}if(this._emitProgress(e,{phase:"model",progress:.16,label:"Downloading hand model\u2026"}),typeof fetch!="function")return null;let r=h0(),a=!1,o=()=>{try{r.abort()}catch{}};if(t){if(t.aborted)throw Ue(De.ABORTED,"Gesture initialization was cancelled.");typeof t.addEventListener=="function"&&t.addEventListener("abort",o,{once:!0})}let c=setTimeout(()=>{a=!0;try{r.abort()}catch{}},Math.max(1,i));try{let l;try{l=await fetch(s,{signal:r.signal,credentials:"same-origin"})}catch(f){if(a)throw Ue(De.MODEL,"Loading the hand model timed out.",f);if(t&&t.aborted)throw Ue(De.ABORTED,"Gesture initialization was cancelled.",f);return null}if(!l||!l.ok)return null;let h=l.headers&&typeof l.headers.get=="function"?Number(l.headers.get("content-length")):NaN,d=Number.isFinite(h)&&h>0?h:LM,u;if(l.body&&typeof l.body.getReader=="function"){let f=l.body.getReader(),g=[],_=0,p=0;try{for(;;){let{done:m,value:v}=await f.read();if(m)break;if(v&&v.byteLength){g.push(v),_+=v.byteLength;let b=Math.min(1,_/Math.max(1,d));(b-p>=.04||b>=1)&&(p=b,this._emitProgress(e,{phase:"model",progress:.16+b*.58,label:"Downloading hand model\u2026"}))}}}catch(m){if(a)throw Ue(De.MODEL,"Loading the hand model timed out.",m);if(t&&t.aborted)throw Ue(De.ABORTED,"Gesture initialization was cancelled.",m);return null}if(_<=0)return null;u=VM(g,_)}else{let f=await l.arrayBuffer();u=new Uint8Array(f)}return!u||u.byteLength<1024?null:(this._modelBytes=u,this._emitProgress(e,{phase:"model",progress:.74,label:"Hand model downloaded"}),u)}finally{if(clearTimeout(c),t&&typeof t.removeEventListener=="function")try{t.removeEventListener("abort",o)}catch{}}}async _getRecognizer(e,t,i,s,r){if(this._recognizer)return this._emitProgress(e,{phase:"model",progress:.96,label:"Hand tracking ready"}),this._recognizer;let a=this._recognizerPromise;if(a)this._emitProgress(e,{phase:"model",progress:.84,label:"Preparing hand tracking\u2026"});else{a=this._createRecognizer(e,t,i),this._recognizerPromise=a;let o=()=>{this._recognizerPromise===a&&(this._recognizerPromise=null)};a.then(o,o)}try{let o=await Qr(a,{signal:s,timeoutMs:r,timeoutError:Ue(De.MODEL,"Preparing hand tracking timed out."),abortError:Ue(De.ABORTED,"Gesture initialization was cancelled.")});return this._emitProgress(e,{phase:"model",progress:.96,label:"Hand tracking ready"}),o}catch(o){throw Vn(o)?o:Ue(De.MODEL,"The hand tracking model could not be started.",o)}}async _createRecognizer(e,t,i){let s;try{s=wh(NM).replace(/\/+$/,"")}catch(f){throw Ue(De.MODEL,"The hand tracking WASM path could not be resolved.",f)}let r;try{if(r=await t.FilesetResolver.forVisionTasks(s),!r)throw new Error("Empty WASM fileset.")}catch(f){throw Ue(De.MODEL,"The hand tracking engine (WebAssembly) could not be loaded.",f)}let a=wh(l0),o=!!i&&i.byteLength>0,c=f=>{let g={delegate:f};return o?g.modelAssetBuffer=i:g.modelAssetPath=a,{baseOptions:g,runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}},l=async f=>(this._emitProgress(e,{phase:"model",progress:f==="GPU"?.84:.9,label:f==="GPU"?"Starting hand tracking (GPU)\u2026":"Starting hand tracking (CPU)\u2026"}),t.GestureRecognizer.createFromOptions(r,c(f))),h=null,d="CPU",u=null;if(!this._preferCpu)try{h=await l("GPU"),d="GPU"}catch(f){u=f,this._preferCpu=!0}if(!h)try{h=await l("CPU"),d="CPU"}catch(f){throw Ue(De.MODEL,"The hand tracking model could not be started.",f||u)}if(!h||typeof h.recognizeForVideo!="function"){try{h&&typeof h.close=="function"&&h.close()}catch{}throw Ue(De.MODEL,"The hand tracking model could not be started.")}return this._recognizer=h,this._recognizerDelegate=d,h}_discardRecognizer(){let e=this._recognizer;if(this._recognizer=null,this._recognizerDelegate=null,e&&typeof e.close=="function")try{e.close()}catch{}}_cameraConstraints(){return{video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30,max:30}},audio:!1}}async _openCamera(e){let t=this._sessionAbort,i=t?t.signal:null,s=typeof navigator<"u"?navigator:null,r=s&&s.mediaDevices;if(!r||typeof r.getUserMedia!="function")throw Ue(De.UNSUPPORTED,"This browser does not support camera access.");let a;try{a=r.getUserMedia(this._cameraConstraints())}catch(h){throw Th(h)}let o=null;try{o=await Qr(a,{signal:i,timeoutMs:PM,timeoutError:Ue(De.BUSY,"The camera did not respond in time."),abortError:Ue(De.ABORTED,"Gesture initialization was cancelled."),onLate:h=>Eh(h)})}catch(h){throw Vn(h)?h:Th(h)}if(e!==this._generation||i&&i.aborted)throw Eh(o),Ue(De.ABORTED,"Gesture initialization was cancelled.");let c=null,l=null;try{if(c=typeof o.getVideoTracks=="function"&&o.getVideoTracks()[0]||null,!c)throw Ue(De.NOTFOUND,"No camera video track was found.");l=()=>{e!==this._generation||this._stream!==o||this._handleTrackEnded(e)},typeof c.addEventListener=="function"?c.addEventListener("ended",l):c.onended=l,this._stream=o,this._track=c,this._trackEndedHandler=l;let h=this._video;if(!h)throw Ue(De.UNSUPPORTED,"Video element is not available.");if(h.muted=!0,h.playsInline=!0,typeof h.setAttribute=="function")try{h.setAttribute("playsinline",""),h.setAttribute("muted","")}catch{}h.srcObject=o,this._emitProgress(e,{phase:"camera",progress:.5,label:"Starting camera preview\u2026"}),this._ensureCurrent(e);let d;try{d=h.play()}catch(u){throw Bo(u)}if(d&&typeof d.then=="function")try{await Qr(d,{signal:i,timeoutMs:o0,timeoutError:Ue(De.BUSY,"The camera preview did not start in time."),abortError:Ue(De.ABORTED,"Gesture initialization was cancelled.")})}catch(u){throw Vn(u)?u:Bo(u)}if(this._ensureCurrent(e),this._emitProgress(e,{phase:"camera",progress:.8,label:"Waiting for the first camera frame\u2026"}),this._ensureCurrent(e),await this._waitForVideoReady(i,IM),this._ensureCurrent(e),c.readyState==="ended")throw Ue(De.BUSY,"The camera stopped unexpectedly. Please reopen gesture mode.");return o}catch(h){if(c&&l){if(typeof c.removeEventListener=="function")try{c.removeEventListener("ended",l)}catch{}else if(c.onended===l)try{c.onended=null}catch{}}if(this._stream===o&&(this._stream=null,this._track=null,this._trackEndedHandler=null),this._video&&this._video.srcObject===o){try{this._video.pause()}catch{}try{this._video.srcObject=null}catch{}}throw Eh(o),this._clearOverlay(!0),Vn(h)?h:Th(h)}}_isVideoReady(e){return!(!e||!(Number(e.videoWidth)>0&&Number(e.videoHeight)>0)||typeof e.readyState=="number"&&e.readyState<2)}_waitForVideoReady(e,t){let i=this._video;return!i||this._isVideoReady(i)?Promise.resolve():new Promise((s,r)=>{let a=!1,o=[],c=u=>{if(!a){a=!0;for(let f of o)try{f()}catch{}u?r(u):s()}},l=()=>{this._isVideoReady(i)?c():i.ended&&c(Ue(De.BUSY,"The camera stream ended before any frames arrived."))};if(typeof i.addEventListener=="function")for(let u of["loadedmetadata","loadeddata","canplay","playing","resize","timeupdate"])i.addEventListener(u,l),o.push(()=>{try{i.removeEventListener(u,l)}catch{}});let h=setInterval(l,60);o.push(()=>clearInterval(h));let d=setTimeout(()=>c(Ue(De.BUSY,"The camera did not start producing frames in time.")),Math.max(1,t));if(o.push(()=>clearTimeout(d)),e){if(e.aborted){c(Ue(De.ABORTED,"Gesture initialization was cancelled."));return}if(typeof e.addEventListener=="function"){let u=()=>c(Ue(De.ABORTED,"Gesture initialization was cancelled."));e.addEventListener("abort",u,{once:!0}),o.push(()=>{try{e.removeEventListener("abort",u)}catch{}})}}l()})}_handleTrackEnded(e){e===this._generation&&(this._state!=="ready"&&this._state!=="paused"||this._failCurrentSession(Ue(De.BUSY,"The camera stopped unexpectedly. Please reopen gesture mode.")))}_stopCamera(){let e=this._stream,t=this._track,i=this._trackEndedHandler;if(this._stream=null,this._track=null,this._trackEndedHandler=null,t&&i){if(typeof t.removeEventListener=="function")try{t.removeEventListener("ended",i)}catch{}else if(t.onended===i)try{t.onended=null}catch{}}e&&Eh(e);let s=this._video;if(s){try{s.pause()}catch{}try{s.srcObject=null}catch{}}}_teardown(){this._cancelLoop(),this._stopCamera(),this._clearOverlay(!0),this._detachPageHide(),this._inferring=!1,this._noHandFrames=0,this._inferenceErrors=0,this._lastInferenceAt=0,this._status=null,this._stage=null,this._state!=="idle"&&(this._state="idle")}_failCurrentSession(e){let t=this._callbacks,i=this._sessionAbort;if(this._sessionAbort=null,this._generation++,this._modelBytesPromise=null,i)try{i.abort()}catch{}this._teardown(),this._callbacks={...Mh},jr(t&&t.onStatus,{type:"error",code:e.code,message:e.message})}_startLoop(e){this._loopGen=e,this._loopActive=!0,this._loopScheduled=!1,this._loopTimerId=null,this._loopTimerKind=null,this._scheduleNextFrame()}_cancelLoop(){this._loopActive=!1,this._loopScheduled=!1,this._loopGen=null;let e=this._loopTimerId,t=this._loopTimerKind;if(this._loopTimerId=null,this._loopTimerKind=null,e!=null)try{t==="raf"&&typeof cancelAnimationFrame=="function"?cancelAnimationFrame(e):t==="timeout"&&clearTimeout(e)}catch{}}_scheduleNextFrame(){!this._loopActive||this._loopScheduled||this._state!=="ready"||this._loopGen===this._generation&&(this._loopScheduled=!0,typeof requestAnimationFrame=="function"?(this._loopTimerKind="raf",this._loopTimerId=requestAnimationFrame(this._boundTick)):(this._loopTimerKind="timeout",this._loopTimerId=setTimeout(()=>this._boundTick(Sh()),16)))}_tick(e){if(this._loopScheduled=!1,this._loopTimerId=null,this._loopTimerKind=null,!this._loopActive||this._state!=="ready")return;let t=this._loopGen;if(t!==this._generation)return;this._scheduleNextFrame();let i=typeof e=="number"&&Number.isFinite(e)?e:Sh();if(this._lastInferenceAt&&i-this._lastInferenceAt<EM-1.5||this._inferring||typeof document<"u"&&document.hidden)return;let s=this._video;if(!s||!this._isVideoReady(s)||s.paused||s.ended)return;let r=this._recognizer;if(!r||typeof r.recognizeForVideo!="function")return;let a=Math.max(Math.round(i),this._lastTimestamp+1);this._lastTimestamp=a,this._lastInferenceAt=i,this._inferring=!0;let o;try{o=r.recognizeForVideo(s,a)}catch(c){this._inferring=!1,this._handleInferenceFailure(t,c);return}if(o&&typeof o.then=="function"){o.then(c=>{try{t===this._generation&&this._processResult(t,c,a)}catch{}finally{t===this._generation&&(this._inferring=!1)}},c=>{t===this._generation&&(this._inferring=!1,this._handleInferenceFailure(t,c))});return}this._inferring=!1,this._processResult(t,o,a)}_handleInferenceFailure(e,t){if(e!==this._generation||(this._inferenceErrors++,this._inferenceErrors<RM))return;this._recognizerDelegate==="GPU"&&(this._preferCpu=!0),this._discardRecognizer(),this._failCurrentSession(Ue(De.MODEL,"Gesture recognition stopped unexpectedly.",t))}_processResult(e,t,i){if(e!==this._generation||this._state!=="ready")return;let s=this._video,r=s&&Number(s.videoWidth)||0,a=s&&Number(s.videoHeight)||0,o=r>0&&a>0?r/a:wM,c=null,l=t&&Array.isArray(t.landmarks)?t.landmarks:null;if(l&&l.length>0){let u=l[0];Array.isArray(u)&&u.length>=bh&&(c=u)}let h="None",d=0;if(c){let u=t&&Array.isArray(t.gestures)?t.gestures:null;if(u&&u.length>0&&Array.isArray(u[0])&&u[0].length>0){let f=u[0][0];for(let g of u[0])g&&typeof g.score=="number"&&f&&typeof f.score=="number"&&g.score>f.score&&(f=g);f&&typeof f.categoryName=="string"&&f.categoryName&&(h=f.categoryName),f&&typeof f.score=="number"&&Number.isFinite(f.score)&&(d=f.score)}}if(this._inferenceErrors=0,c){if(this._noHandFrames=0,this._status!=="tracking"&&(this._status="tracking",this._emitStatus(e,{type:"tracking"}),e!==this._generation||this._state!=="ready"))return}else if(this._noHandFrames++,this._status!=="lost"&&this._noHandFrames>=AM&&(this._status="lost",this._emitStatus(e,{type:"lost"}),e!==this._generation||this._state!=="ready"))return;c?this._drawSkeleton(c):this._clearOverlay(!1),!(e!==this._generation||this._state!=="ready")&&this._emitFrame(e,{label:h,score:d,landmarks:c,aspect:o,timestamp:i})}_resetOverlaySize(){let e=this._overlay;if(e)try{e.width!==320&&(e.width=320),e.height!==240&&(e.height=240)}catch{}}_getOverlayContext(){if(this._overlayCtx)return this._overlayCtx;if(this._overlayCtxFailed||!this._overlay)return null;try{let e=typeof this._overlay.getContext=="function"?this._overlay.getContext("2d"):null;e?this._overlayCtx=e:this._overlayCtxFailed=!0}catch{this._overlayCtxFailed=!0}return this._overlayCtx}_clearOverlay(e){let t=this._overlay;if(!t){this._overlayDrawn=!1;return}if(!e&&!this._overlayDrawn)return;this._overlayDrawn=!1;let i=this._getOverlayContext();if(i)try{i.clearRect(0,0,t.width||320,t.height||240)}catch{}}_drawSkeleton(e){let t=this._overlay;if(!t)return;let i=this._getOverlayContext();if(!i)return;let s=t.width||320,r=t.height||240,a=new Array(bh);for(let o=0;o<bh;o++){let c=e[o]||{},l=Number.isFinite(c.x)?c.x:.5,h=Number.isFinite(c.y)?c.y:.5;a[o]={x:(1-l)*s,y:h*r}}try{i.clearRect(0,0,s,r),i.save(),i.lineCap="round",i.lineJoin="round",i.strokeStyle=FM,i.lineWidth=5,i.beginPath();for(let[o,c]of c0){let l=a[o],h=a[c];!l||!h||(i.moveTo(l.x,l.y),i.lineTo(h.x,h.y))}i.stroke(),i.strokeStyle=UM,i.lineWidth=1.6,i.beginPath();for(let[o,c]of c0){let l=a[o],h=a[c];!l||!h||(i.moveTo(l.x,l.y),i.lineTo(h.x,h.y))}i.stroke();for(let o=0;o<bh;o++){let c=a[o],l=HM.has(o),h=o===0;i.fillStyle=OM,i.beginPath(),i.arc(c.x,c.y,h?4.6:3.8,0,Math.PI*2),i.fill(),i.fillStyle=l?kM:h?zM:BM,i.beginPath(),i.arc(c.x,c.y,l?2.6:h?3:2.2,0,Math.PI*2),i.fill()}i.restore(),this._overlayDrawn=!0}catch{this._overlayDrawn=!0}}};var WM=180/Math.PI,d0=1e-9,f0=.001,Wn=0,XM=1,Ud=2,p0=3,ea=4,Ph=5,qM=6,YM=7,ko=8,Rh=9,ZM=10,JM=11,KM=12,Od=13,$M=14,jM=15,QM=16,Bd=17,eS=18,tS=19,m0=20,iS=80,nS=1.02,sS=100,rS=1.45,aS=.55,oS=.35,lS=.65;function cS(n,e){return typeof n=="number"&&Number.isFinite(n)&&n>0?n:e}function ds(n,e,t){let i=(n.x-e.x)*t,s=n.y-e.y;return Math.hypot(i,s)}function Ih(n,e,t,i){let s=(n.x-e.x)*i,r=n.y-e.y,a=(t.x-e.x)*i,o=t.y-e.y,c=Math.hypot(s,r),l=Math.hypot(a,o);if(c<=d0||l<=d0)return 0;let h=(s*a+r*o)/(c*l);return h>1?h=1:h<-1&&(h=-1),Math.acos(h)*WM}function Ch(n,e,t,i,s,r){let a=180-Ih(n[e],n[t],n[i],r),o=180-Ih(n[t],n[i],n[s],r);if(a+o>iS)return!1;let c=ds(n[Wn],n[t],r);return ds(n[Wn],n[s],r)>=c*nS}function hS(n,e,t){let i=180-Ih(n[XM],n[Ud],n[p0],e),s=180-Ih(n[Ud],n[p0],n[ea],e);if(i+s>sS)return!1;let r=ds(n[Wn],n[Ud],e);return ds(n[Wn],n[ea],e)<r*rS?!1:ds(n[ea],n[Ph],e)/t>=aS}function _0(n,e=4/3){if(!Array.isArray(n)||n.length<21)throw new TypeError("handMetrics expects an array of 21 hand landmarks");for(let v=0;v<21;v+=1){let b=n[v];if(!b||!Number.isFinite(b.x)||!Number.isFinite(b.y))throw new TypeError(`handMetrics landmark ${v} must have finite x and y`)}let t=n,i=cS(e,4/3),s=ds(t[Wn],t[Rh],i),r=s>f0?s:f0,a=(t[Wn].x+t[Ph].x+t[Rh].x+t[Od].x+t[Bd].x)/5,o=(t[Wn].y+t[Ph].y+t[Rh].y+t[Od].y+t[Bd].y)/5,c=ds(t[ea],t[ko],i)/r,l=ds(t[ko],t[m0],i)/r,h={thumb:hS(t,i,r),index:Ch(t,Ph,qM,YM,ko,i),middle:Ch(t,Rh,ZM,JM,KM,i),ring:Ch(t,Od,$M,jM,QM,i),pinky:Ch(t,Bd,eS,tS,m0,i)},u=!h.index&&!h.middle&&!h.ring&&!h.pinky,f=!u&&c<=oS,g=h.index&&!h.middle&&!h.ring&&!h.pinky,_=h.index&&h.middle&&!h.ring&&!h.pinky,p=h.thumb&&h.index&&h.pinky&&!h.middle&&!h.ring,m=h.index&&h.middle&&h.ring&&h.pinky&&l>=lS&&!f;return{palm:{x:a,y:o},indexTip:{x:t[ko].x,y:t[ko].y},thumbTip:{x:t[ea].x,y:t[ea].y},wrist:{x:t[Wn].x,y:t[Wn].y},handScale:r,pinchRatio:c,spread:l,fingers:h,pinch:f,fist:u,pointing:g,openPalm:m,victory:_,ily:p}}function g0(n){let e={x:n.x,y:n.y};return Number.isFinite(n.z)&&(e.z=n.z),e}function x0(n,e,t){if(e==null)return n==null?null:g0(n);if(n==null)return g0(e);let i=Number.isFinite(t)?Math.min(1,Math.max(0,t)):.5,s={x:n.x+(e.x-n.x)*i,y:n.y+(e.y-n.y)*i},r=n.z,a=e.z;if(Number.isFinite(r)||Number.isFinite(a)){let o=Number.isFinite(r)?r:0,c=Number.isFinite(a)?a:0;s.z=o+(c-o)*i}return s}function v0(n,e,{mirror:t=!0}={}){let i=e.width,s=e.height;return{x:t?(1-n.x)*i:n.x*i,y:n.y*s}}var Et=n=>document.getElementById(n),qn=(n,e,t)=>Math.min(t,Math.max(e,n)),Ks=()=>performance.now(),E0=()=>new Promise(n=>requestAnimationFrame(n)),zd=n=>(n&&typeof n.catch=="function"&&n.catch(()=>{}),n),Hd=window.matchMedia("(prefers-reduced-motion: reduce)"),Gd=new URLSearchParams(window.location.search),qd=Gd.has("test"),A0=["high","medium","low"].includes(Gd.get("quality"))?Gd.get("quality"):null;xf();document.documentElement.classList.remove("no-js");document.documentElement.dataset.palette="rose";function uS(){let n=Number(navigator.deviceMemory||8),e=Number(navigator.hardwareConcurrency||8),t=window.matchMedia("(pointer: coarse)").matches,i=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent);return n<=2||e<=2?"low":t||i||n<=4?"medium":"high"}function Yd(n){let e=Et("cover");e&&(e.hidden=!0);let t=Et("webgl-fallback");if(t){let r=t.querySelector("h2"),a=t.querySelector("p:not(.eyebrow):not(.fallback__note)");n&&(r&&(r.textContent="\u5149\u7EBF\u6682\u65F6\u8D70\u795E\u4E86"),a&&(a.textContent=n)),t.hidden=!1}let i=Et("app");i&&(i.inert=!0);let s=document.querySelector(".skip-link");s&&s.setAttribute("href","#webgl-fallback"),t&&(t.setAttribute("tabindex","-1"),t.focus?.({preventScroll:!0}))}var Zs=ff(window.location.search),qo=new il(Zs.to),dS=Hd.matches,ca=A0||(qd?"high":uS()),fS=!A0&&!qd,pi=dS,Ai=Et("scene"),kt;try{kt=new dh({canvas:Ai,quality:ca,reducedMotion:pi}),kt.resize(window.innerWidth,window.innerHeight)}catch(n){throw console.warn("WebGL scene could not start.",n),Yd("\u8FD9\u53F0\u8BBE\u5907\u6216\u6D4F\u89C8\u5668\u6682\u65F6\u6253\u4E0D\u5F00 3D \u573A\u666F\u3002\u8BF7\u7528\u6700\u65B0\u7248\u7684 Chrome\u3001Edge \u6216 Safari \u518D\u8BD5\u4E00\u6B21\u3002"),n}Ai.style.touchAction="none";Ai.addEventListener("webglcontextlost",n=>{n.preventDefault(),zh=!0;try{Hh({silent:!0}),zd(Ot.suspend())}catch{}Yd("\u8FD9\u68F5\u6811\u7684\u5149\u6682\u65F6\u8D70\u4E22\u4E86\u3002\u5237\u65B0\u4E00\u4E0B\u9875\u9762\uFF0C\u5B83\u5C31\u4F1A\u56DE\u6765\u3002")});var at=new fh(kt.camera,{width:window.innerWidth,height:window.innerHeight,reducedMotion:pi,autoRotate:!1,onCircle:()=>{ri&&!mi&&gi?.triggerAction("circle")}}),Zd=()=>Math.min(window.devicePixelRatio||1,ca==="low"?1:1.6),Yn=new ph(Et("fx"),{reducedMotion:pi});Yn.resize(window.innerWidth,window.innerHeight,Zd());var Ot=new gh,Dh=Et("sound-btn"),Nh=Et("cover-sound-btn"),y0=Et("cover-sound-label"),kh=Et("gesture-btn"),bt=Et("gesture-panel"),b0=Et("gesture-chip"),Xn=Et("camera-loading-text"),tn=Et("gesture-cursor"),pS=Et("gesture-canvas"),mS=Et("gesture-video"),gS=Et("camera-dialog"),_S=Et("enter-btn"),xS=Et("brand"),vS=Et("hints-btn"),yS=Et("reset-view-btn"),qs=Et("gesture-collapse-btn"),bS=Et("gesture-close-btn"),MS=Et("enable-camera-btn"),M0=Array.from(document.querySelectorAll(".sensitivity__btn")),ri=!1,Vo=!1,mi=!1,gi=null;var zh=!1;function ha(){let n=Yo??$o??null;n!==S0&&(S0=n,kt.setHover(n))}var $o=null,Yo=null,S0=null,bi=!1,Ws=new Set,Ei=new Map,Js=!1,Zo=!1,Xs=null;function bn(){at.setAutoRotate(ri&&!mi&&!fi&&!Gi&&!pi)}function Jd(){let n=!Ot.muted;Dh&&(Dh.setAttribute("aria-pressed",String(n)),Dh.setAttribute("aria-label",n?"\u5173\u95ED\u58F0\u97F3":"\u5F00\u542F\u58F0\u97F3")),Nh&&(Nh.setAttribute("aria-pressed",String(n)),Nh.setAttribute("aria-label",n?"\u5173\u95ED\u97F3\u4E50":"\u5F00\u542F\u97F3\u4E50")),y0&&(y0.textContent=n?"\u97F3\u4E50 \xB7 \u5F00":"\u97F3\u4E50 \xB7 \u5173")}async function R0(n){try{n?(await Ot.unlock(),Ot.setMuted(!1),ri&&await Ot.startMusic()):Ot.setMuted(!0)}catch{}Jd()}Dh?.addEventListener("click",()=>{R0(Ot.muted)});Nh?.addEventListener("click",()=>{R0(Ot.muted)});Jd();var _t=new _h({data:Zs,onReset:()=>gi?.reset(),onHotspotActivate:n=>$d(n),onWishStarActivate:()=>{gi&&gi.trigger("star")}});gi=new yh({scene:kt,view:at,ui:_t,fx:Yn,audio:Ot,store:qo,data:Zs,reducedMotion:pi});_t.initHotspots(kt.getPickableMeta());_t.syncHotspots(kt.getPickableMeta());var SS=new Map(kt.getPickableMeta().map(n=>[n.id,n.label]));window.addEventListener("gift:modalchange",n=>{let e=!!n.detail?.open;mi!==e&&(mi=e,mi&&(bi&&(at.endDrag(),bi=!1),jd(),Ys(),Mn=!!(fi||Gi),en=0),bn())});var C0=1/0;async function Kd(){if(ri||Vo)return;Vo=!0,document.body.classList.add("unfolding"),at.setAutoRotate(!1),at.reset(),Ot.unlock().then(()=>Ot.muted?null:Ot.startMusic()).catch(()=>{});let n=_t.enterApp();if(Zs.isPersonalized&&(await n,Et("app").inert=!0,await _f(Zs,pi),Et("app").inert=!1),C0=performance.now(),await n,ri=!0,Vo=!1,Et("app").dataset.entered="true",!pi)for(;kt.progress<1&&!zh;)await E0();document.body.classList.remove("unfolding"),bn(),_t.showWhisper("\u6811\u4E3A\u4F60\u4EAE\u4E86\u3002\u8F7B\u89E6\u6302\u9970\uFF0C\u627E\u627E\u5341\u4E2A\u5C0F\u79D8\u5BC6\u3002",{duration:2700}),setTimeout(()=>_t.hideStageNote(),5500);let e=kt.getScreenPoint("star");e?.visible&&Yn.stardust({x:e.x,y:e.y,count:26,radius:130})}document.body.classList.add("unfolding");if(!Zs.isPersonalized&&!pi){let n=function(){if(document.hidden){document.addEventListener("visibilitychange",n,{once:!0});return}!ri&&!Vo&&(Kd(),window.addEventListener("pointerdown",()=>{Ot.muted||Ot.unlock().then(()=>Ot.startMusic()).catch(()=>{})},{once:!0}))};requestAnimationFrame(()=>setTimeout(n,3200))}_S?.addEventListener("click",()=>{Kd()});vS?.addEventListener("click",n=>{_t.openHints(n.currentTarget),_t.hideStageNote()});yS?.addEventListener("click",()=>{at.reset(),_t.hideStageNote()});Et("sound-btn")?.addEventListener("keydown",n=>n.stopPropagation());function $d(n){!ri||mi||(_t.hideStageNote(),$o=null,Yo=null,ha(),Ot.unlock().catch(()=>{}),gi.trigger(n))}function P0(){_t.hideStageNote()}function Vd(n,e){return Math.hypot(n.x-e.x,n.y-e.y)}function wS(){let n=Array.from(Ei.values());Xs=n.length>=2?{distance:Math.max(1,Vd(n[0],n[1]))}:null,Js=!1,at.endDrag()}function TS(){bi&&(at.endDrag(),bi=!1)}Ai.addEventListener("pointerdown",n=>{if(!(!ri||mi)&&!(n.pointerType==="mouse"&&n.button!==0)){P0(),Ei.set(n.pointerId,{x:n.clientX,y:n.clientY});try{Ai.setPointerCapture(n.pointerId)}catch{}Ei.size===1?(TS(),$o=null,ha(),Js=!0,Ti={pointerId:n.pointerId,x:n.clientX,y:n.clientY,time:Ks(),moved:!1},at.beginDrag(),Ai.style.cursor="grabbing"):Ei.size===2&&(Ti=null,wS())}});var Ti=null,I0=0;function L0(n,e){n<1&&(I0=qn(1-2*e/window.innerHeight,-1,1)),at.zoomBy(n)}Ai.addEventListener("pointermove",n=>{if(!ri||mi)return;let e=Ei.get(n.pointerId);if(e){let i=n.clientX-e.x,s=n.clientY-e.y;if(Ei.set(n.pointerId,{x:n.clientX,y:n.clientY}),Ti&&Math.hypot(n.clientX-Ti.x,n.clientY-Ti.y)>6&&(Ti.moved=!0),Ei.size>=2){let r=Array.from(Ei.values());if(!Xs)Xs={distance:Math.max(1,Vd(r[0],r[1]))};else{let a=Math.max(1,Vd(r[0],r[1]));L0(Xs.distance/a,(r[0].y+r[1].y)/2),Xs.distance=a}}else Js&&at.dragBy(i,s);return}if(n.pointerType==="touch")return;let t=kt.pickAt(n.clientX,n.clientY,window.innerWidth,window.innerHeight);$o=t||null,ha(),Ai.style.cursor=t?"pointer":"grab"});function D0(n,e=!1){if(Ei.has(n.pointerId)){if(Ei.delete(n.pointerId),Ei.size===1){Xs=null,Ti=null,Js=!0,at.beginDrag();return}if(Ei.size===0){let t=!!(Ti&&!Ti.moved&&!e&&Ks()-Ti.time<650),i=Ti?.x,s=Ti?.y,r=Ti?.pointerId;if(Ti=null,Xs=null,Js=!1,at.endDrag(),Ai.style.cursor="grab",t&&r===n.pointerId){let a=kt.pickAt(i,s,window.innerWidth,window.innerHeight);a&&$d(a)}}}}Ai.addEventListener("pointerup",n=>D0(n,!1));Ai.addEventListener("pointercancel",n=>D0(n,!0));Ai.addEventListener("pointerleave",n=>{n.pointerType==="touch"||Js||($o=null,ha(),Ai.style.cursor="grab")});Ai.addEventListener("wheel",n=>{if(!ri||mi)return;n.preventDefault(),P0();let e=Math.exp(qn(n.deltaY,-180,180)*.0012);L0(e,n.clientY)},{passive:!1});var N0=new Set(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"]),ES='input, textarea, select, [contenteditable="true"]';function AS(n){return!!n?.closest?.(ES)}function RS(n){if(!ri||mi){bi&&(at.endDrag(),bi=!1);return}let e=(Ws.has("ArrowRight")?1:0)-(Ws.has("ArrowLeft")?1:0),t=(Ws.has("ArrowDown")?1:0)-(Ws.has("ArrowUp")?1:0);if((e||t)&&!bi&&!Js&&Ei.size===0&&(at.beginDrag(),bi=!0),bi){if(!e&&!t){at.endDrag(),bi=!1;return}at.dragBy(e*620*n,t*320*n)}}var ta="",kd=0,zo=[];window.addEventListener("keydown",n=>{if(!ri||mi||n.metaKey||n.ctrlKey||n.altKey||AS(n.target))return;if(N0.has(n.key)){n.preventDefault(),n.repeat||Ws.add(n.key),_t.hideStageNote();return}if(n.key==="+"||n.key==="="){n.preventDefault(),at.zoomBy(.9),_t.hideStageNote();return}if(n.key==="-"||n.key==="_"){n.preventDefault(),at.zoomBy(1.1),_t.hideStageNote();return}if(n.key==="r"||n.key==="R"){if(n.repeat)return;at.reset(),_t.hideStageNote();return}if(n.repeat)return;let e=n.key.toLowerCase();if(!/^[a-z]$/.test(e)){ta="";return}let t=Ks();t-kd>4e3&&(ta=""),kd=t,ta=(ta+e).slice(-8),ta.includes("merry")&&(ta="",kd=0,_t.hideStageNote(),gi.triggerAction("aurora"))});window.addEventListener("keyup",n=>{N0.has(n.key)&&Ws.delete(n.key)});window.addEventListener("blur",()=>{Ws.clear(),bi&&(at.endDrag(),bi=!1)});xS?.addEventListener("click",()=>{if(!ri||mi)return;let n=Ks();zo=zo.filter(e=>n-e<2800),zo.push(n),zo.length>=5&&(zo=[],_t.hideStageNote(),gi.triggerAction("aurora"))});var gs=!1,Gi=!1,fi=!1,fs=0,Sn=qo.getSensitivity(),Mn=!1,en=0,ms="none",Ho="none",Go=0,Fh=0,Qi=null,aa=null,oa=null,Wo=null,ps=0,la=null,Uh=0,Oh=!1,w0=new Map,Wd="",Xo=null,CS={Open_Palm:"open",Pointing_Up:"point",Closed_Fist:"fist",Victory:"victory",ILoveYou:"ily"};function T0(n){switch(n?.code||"unknown"){case"unsupported":return"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u6444\u50CF\u5934\u3002\u6362\u7528 Safari \u6216 Chrome \u8BD5\u8BD5\u3002";case"insecure":return"\u6444\u50CF\u5934\u9700\u8981 HTTPS \u624D\u80FD\u6253\u5F00\u3002\u8BF7\u901A\u8FC7\u6B63\u5F0F\u94FE\u63A5\u8BBF\u95EE\u3002";case"permission":return"\u6444\u50CF\u5934\u6743\u9650\u88AB\u62D2\u7EDD\u4E86\u3002\u53EF\u5728\u6D4F\u89C8\u5668\u5730\u5740\u680F\u91CD\u65B0\u5141\u8BB8\uFF0C\u518D\u8BD5\u4E00\u6B21\u3002";case"notfound":return"\u6CA1\u6709\u627E\u5230\u53EF\u7528\u7684\u6444\u50CF\u5934\u3002";case"busy":return"\u6444\u50CF\u5934\u6B63\u88AB\u522B\u7684\u5E94\u7528\u5360\u7528\u3002\u5173\u6389\u5B83\uFF0C\u518D\u8BD5\u4E00\u6B21\u3002";case"model":return"\u624B\u52BF\u8BC6\u522B\u6A21\u578B\u6CA1\u80FD\u52A0\u8F7D\u3002\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u8BD5\u4E00\u6B21\u3002";case"aborted":return"\u624B\u52BF\u5DF2\u53D6\u6D88\u3002";default:return"\u6444\u50CF\u5934\u6CA1\u6709\u51C6\u5907\u597D\u3002\u518D\u8BD5\u4E00\u6B21\u5427\u3002"}}function Jt(n){n!==Wd&&(Wd=n,b0&&(b0.textContent=n))}function F0(){tn&&!tn.hidden&&(tn.hidden=!0)}function PS(n,e){tn&&(tn.hidden=!1,tn.style.left=`${Math.round(n)}px`,tn.style.top=`${Math.round(e)}px`)}function Xd(n){tn&&tn.style.setProperty("--dwell",qn(n,0,1).toFixed(3))}function jd(){Zo&&(at.endDrag(),Zo=!1)}function Jo(){Wo=null,ps=0,la=null,oa=null,Yo=null,F0(),Xd(0),ha()}function Ys(){jd(),ms="none",Ho="none",Go=0,Fh=0,Qi=null,aa=null,Uh=0,Oh=!1,Jo(),Jt("\u628A\u624B\u4E3E\u5230\u753B\u9762\u91CC")}function ia(n,e){switch(n){case"open":Jt("\u270B \u6B63\u5728\u8F6C\u52A8");break;case"pinch":Jt("\u{1F90F} \u62AC\u9AD8\u62C9\u8FD1 \xB7 \u653E\u4F4E\u63A8\u8FDC");break;case"point":Jt("\u261D \u7528\u6307\u5C16\u5BF9\u51C6\u6302\u9970");break;case"fist":Jt("\u270A \u63E1\u7D27\uFF0C\u518D\u7B49\u4E00\u5C0F\u4F1A\u513F");break;case"victory":Jt("\u270C\uFE0F \u6362\u4E00\u79CD\u5149");break;case"ily":Jt("\u{1F91F} \u6536\u5230\u4F60\u7684\u5FC3\u610F\u4E86");break;default:Jt(e?"\u628A\u624B\u52BF\u505A\u6E05\u695A\u4E00\u70B9":"\u628A\u624B\u4E3E\u5230\u753B\u9762\u91CC")}}function IS(n,e,t){if(!t)return"none";let i=[.6,.5,.4][Sn-1]||.5,s=e>=i&&CS[n]||null,r=s==="open"?t.openPalm&&!t.pinch:s==="point"?t.pointing:s==="fist"?t.fist:s==="victory"?t.victory:s==="ily"?t.ily:!1;return s&&r?s:t.pinch?"pinch":t.pointing?"point":t.victory?"victory":t.ily?"ily":t.fist?"fist":t.openPalm?"open":s||"none"}function U0(){return Ei.size>0||bi}function LS(n,e,t){switch(n){case"open":U0()||(at.beginDrag(),Zo=!0),Qi=e.palm?{x:e.palm.x,y:e.palm.y}:null;break;case"pinch":aa=e.palm?e.palm.y:null;break;case"point":oa=null,Wo=null,ps=0,la=null;break;case"fist":Uh=t,Oh=!1;break;case"victory":_t.hideStageNote(),gi.triggerAction("lights");break;case"ily":_t.hideStageNote(),gi.triggerAction("hearts");break;default:break}}function DS(n){n==="open"&&jd(),n==="point"&&Jo()}function NS(){return[.95,.8,.65][Sn-1]||.8}function FS(){return[1450,1200,1e3][Sn-1]||1200}function US(n,e,t){if(!n){Jo();return}let i={width:window.innerWidth,height:window.innerHeight},s=v0(n.indexTip,i,{mirror:!0});oa=x0(oa,s,.45);let r=oa.x,a=oa.y;if(!(r>=0&&r<=i.width&&a>=0&&a<=i.height)){Jo();return}PS(r,a);let c=document.elementFromPoint(r,a),h=!!!c?.closest?.("button, a, input, textarea, select, label, nav, aside, header, dialog, .hud, .dock, .gesture-panel, .whisper, .toast, .wish-star, .sensitivity")&&c?kt.pickAt(r,a,i.width,i.height):null;if(Yo!==(h||null)&&(Yo=h||null,ha()),!h){Wo=null,ps=0,la=null,Xd(0),ia("point",!0);return}h!==Wo&&(Wo=h,ps=0,la=null);let d=NS(),u=e-(w0.get(h)||0)>700,f=la===h,g=0;if(!f&&u&&(ps+=t,g=ps/d,ps>=d&&(w0.set(h,e),la=h,ps=0,g=0,_t.hideStageNote(),Ot.unlock().catch(()=>{}),gi.trigger(h))),Xd(g),f)Jt("\u261D \u5DF2\u7ECF\u78B0\u5230\u5B83\u4E86");else{let _=(SS.get(h)||"").split("\uFF0C")[0];Jt(_?`\u261D \u505C\u4E00\u4E0B \xB7 ${_}`:"\u261D \u505C\u4E00\u4E0B\uFF0C\u5C31\u78B0\u5B83")}}function OS(n,e){if(!n||!Zo&&!U0()&&(at.beginDrag(),Zo=!0,Qi=n.palm?{x:n.palm.x,y:n.palm.y}:null,Qi))return;if(!Qi||!n.palm){Qi=n.palm?{x:n.palm.x,y:n.palm.y}:Qi;return}let t=-(n.palm.x-Qi.x),i=n.palm.y-Qi.y;Qi.x=n.palm.x,Qi.y=n.palm.y;let s=.85+Sn*.075,r=qn(t*820*s,-140,140),a=qn(i*600*s,-120,120);(r||a)&&(at.dragBy(r,a),_t.hideStageNote())}function BS(n){if(!n||!n.palm)return;if(aa===null){aa=n.palm.y;return}let e=n.palm.y-aa;if(aa=n.palm.y,Math.abs(e)<.0015)return;let t=.85+Sn*.075,i=qn(Math.exp(e*2.8*t),.86,1.16);at.zoomBy(i),_t.hideStageNote()}function kS(n){Uh&&(Jt("\u270A \u63E1\u7D27\uFF0C\u518D\u7B49\u4E00\u5C0F\u4F1A\u513F"),!Oh&&n-Uh>=FS()&&(Oh=!0,_t.hideStageNote(),gi.triggerAction("snow")))}function O0(n){if(!n||!gs||!fi||mi)return;let e=Number.isFinite(n.now)?n.now:Ks(),t=null;if(Array.isArray(n.landmarks)&&n.landmarks.length>=21)try{t=_0(n.landmarks,Number.isFinite(n.aspect)?n.aspect:4/3)}catch{t=null}let i=t?IS(n.label||"None",Number(n.score)||0,t):"none";if(Mn){F0(),i==="none"?(en||(en=e),e-en>=220&&(Mn=!1,en=0,Ys())):en=0;return}let s=Fh?qn((e-Fh)/1e3,0,.1):0;Fh=e;let r=[1.25,1,.78][Sn-1]||1,a=i==="none"?170*r:i==="open"||i==="pinch"||i==="point"?75*r:110*r;if(i===ms)Ho=ms,Go=e;else if(i===Ho){if(e-Go>=a){let c=ms;c!=="none"&&DS(c),ms=i,Ho=i,Go=e,i!=="none"?LS(i,t,e):ia("none",!!t)}}else Ho=i,Go=e;let o=ms;o==="open"?(OS(t,e),ia("open",!0)):o==="pinch"?(BS(t),ia("pinch",!0)):o==="point"?US(t,e,s):o==="fist"?t?kS(e):ia("fist",!1):(o==="victory"||o==="ily")&&ia(o,!!t)}function zS(){bt&&(bt.hidden=!1,bt.classList.remove("is-collapsed"),qs&&(qs.setAttribute("aria-expanded","true"),qs.setAttribute("aria-label","\u6536\u8D77\u624B\u52BF\u9762\u677F")),kh?.setAttribute("aria-expanded","true"),gs=!0)}function HS(){bt&&(bt.hidden=!0,gs=!1,kh?.setAttribute("aria-expanded","false"))}function Hh({silent:n=!1}={}){if(!gs&&!Gi&&!fi)return;fs+=1,Gi=!1,fi=!1,Ys(),Mn=!1,en=0,Jo(),Jt("\u628A\u624B\u4E3E\u5230\u753B\u9762\u91CC"),Bh();let e=!!(bt&&bt.contains(document.activeElement));HS(),e&&kh?.focus({preventScroll:!0}),bn(),n||_t.hideStageNote()}function Bh(){if(Xo)try{let n=Xo.disable();n&&typeof n.catch=="function"&&n.catch(()=>{})}catch{}}async function B0(){if(Gi||fi)return;Xo||(Xo=new Ah({video:mS,overlay:pS})),_t.closeDialog(gS),zS(),fs+=1;let n=fs;Gi=!0,fi=!1,Mn=!1,en=0,Ys(),Jt("\u628A\u624B\u4E3E\u5230\u753B\u9762\u91CC"),bt&&(bt.dataset.gestureState="loading"),Xn&&(Xn.textContent="\u6B63\u5728\u51C6\u5907\u8BC6\u522B\u624B\u52BF\u2026"),bn(),_t.hideStageNote();try{if(await Xo.enable({onProgress:e=>{if(n===fs&&(bt&&(bt.dataset.gestureState="loading"),!!Xn))if(e.phase==="model"){let t=Number.isFinite(e.progress)?Math.round(e.progress*100):null;Xn.textContent=t===null?"\u6B63\u5728\u51C6\u5907\u8BC6\u522B\u624B\u52BF\u2026":`\u6B63\u5728\u51C6\u5907\u8BC6\u522B\u624B\u52BF ${t}%`}else e.phase==="camera"&&(Xn.textContent="\u6B63\u5728\u6253\u5F00\u6444\u50CF\u5934\u2026")},onFrame:e=>{n===fs&&O0(e)},onStatus:e=>{if(n===fs)if(e.type==="ready")Gi=!1,fi=!0,bt&&(bt.dataset.gestureState="ready"),Jt("\u628A\u624B\u4E3E\u5230\u753B\u9762\u91CC"),bn();else if(e.type==="tracking"){if(!fi)return;bt&&(bt.dataset.gestureState="tracking"),ms==="none"&&!Mn&&Jt("\u770B\u5230\u4F60\u4E86\uFF0C\u5F20\u5F00\u624B\u638C\u6216\u6307\u4E00\u6307")}else if(e.type==="lost"){if(!fi)return;bt&&(bt.dataset.gestureState="ready"),Ys(),Mn&&(mi||(Mn=!1,en=0)),Jt("\u6325\u6325\u624B\uFF0C\u8BA9\u6211\u770B\u5230\u4F60")}else e.type==="error"&&!mi&&(Gi=!1,fi=!1,Mn=!1,en=0,Ys(),bt&&(bt.dataset.gestureState="error"),Xn&&(Xn.textContent=T0({code:e.code})),Jt("\u6444\u50CF\u5934\u6CA1\u6709\u51C6\u5907\u597D \xB7 \u518D\u70B9\u4E00\u6B21\u9694\u7A7A\u624B\u52BF"),Bh(),bn())}}),n!==fs)return;Gi=!1,fi=!0,bt&&(bt.dataset.gestureState="ready"),bn()}catch(e){if(n!==fs)return;Gi=!1,fi=!1,bt&&(bt.dataset.gestureState="error");let t=T0(e);Xn&&(Xn.textContent=t),Jt("\u6444\u50CF\u5934\u6CA1\u6709\u6253\u5F00"),Bh(),bn()}}function k0(){if(!bt||!gs)return;let n=bt.classList.toggle("is-collapsed");qs&&(qs.setAttribute("aria-expanded",String(!n)),qs.setAttribute("aria-label",n?"\u5C55\u5F00\u624B\u52BF\u9762\u677F":"\u6536\u8D77\u624B\u52BF\u9762\u677F"))}kh?.addEventListener("click",n=>{ri&&(gs?!fi&&!Gi&&bt?.dataset.gestureState==="error"?B0():k0():_t.openCameraDialog(n.currentTarget))});MS?.addEventListener("click",()=>{ri&&B0()});bS?.addEventListener("click",()=>{Hh()});qs?.addEventListener("click",()=>{k0()});M0.forEach(n=>{let e=Number(n.dataset.level)||2;n.setAttribute("aria-pressed",String(e===Sn)),n.addEventListener("click",()=>{Sn=qo.setSensitivity(e),M0.forEach(t=>{t.setAttribute("aria-pressed",String(Number(t.dataset.level)===Sn))}),Ot.unlock().then(()=>Ot.uiClick()).catch(()=>{})})});document.addEventListener("visibilitychange",()=>{document.hidden?(Hh({silent:!0}),zd(Ot.suspend()),bi&&(at.endDrag(),bi=!1)):(Ko=Ks(),na=0,sa=0,ra=0,zd(Ot.resume()),bn())});window.addEventListener("pagehide",()=>{Hh({silent:!0}),Bh()});function GS(){Yn.resize(window.innerWidth,window.innerHeight,Zd())}function Qd(){let n=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);kt.resize(n,e),at.resize(n,e),Yn.resize(n,e,Zd())}window.addEventListener("resize",Qd);window.addEventListener("orientationchange",()=>{window.setTimeout(Qd,120)});function VS(n){!["high","medium","low"].includes(n)||n===ca||(ca=n,kt.setQuality(n),GS(),Qd())}function WS(n){pi=!!n,kt.setReducedMotion(pi),at.setReducedMotion(pi),Yn.setReducedMotion(pi),_t.setReducedMotion(pi),gi?.setReducedMotion?.(pi),bn()}Hd.addEventListener&&Hd.addEventListener("change",n=>{WS(n.matches)});var Ko=Ks(),XS=Ko,na=0,sa=0,ra=0,Lh=0;function qS(n,e){if(!ri||!fS||zh||(Lh||(Lh=n),n-Lh<4500)||(na||(na=n,sa=0,ra=0),sa+=1,ra+=e,n-na<2400))return;let t=ra/Math.max(1,sa),i=["high","medium","low"].indexOf(ca),s=i===0?.026:.036;i>=0&&i<2&&t>s?(VS(["high","medium","low"][i+1]),Lh=n,na=n,sa=0,ra=0):(na=n,sa=0,ra=0)}function z0(n){if(zh)return;requestAnimationFrame(z0);let e=Math.max(0,(n-Ko)/1e3);Ko=n;let t=qn(e,.001,.05),i=(n-XS)/1e3;RS(t);let s=us.targetY+I0*Math.max(0,1-at.zoomFactor)*5.1;at.target.y+=(s-at.target.y)*(pi?1:1-Math.exp(-t*7)),at.update(t,n/1e3);let r=kt.progress=pi?1:qn((n-C0)/6e3,0,1);if(r<1){let a=(1-r)**2,o=kt.camera,c=at.baseDistance*(1+.32*a),l=at.theta-.85*a,h=at.phi-.09*a;o.position.set(Math.sin(l)*c*Math.sin(h),us.targetY+c*Math.cos(h),Math.cos(l)*c*Math.sin(h)),o.lookAt(0,us.targetY-.45*Math.sin(r*Math.PI),0)}kt.render(t,i),Yn.update(t),Yn.render(),_t.updateHotspotPositions(kt),qS(n,e)}requestAnimationFrame(n=>{Ko=n,z0(n)});qd&&(window.__giftTest={data:Zs,scene:kt,view:at,fx:Yn,audio:Ot,store:qo,ui:_t,director:gi,enter:Kd,activatePick:$d,trigger:n=>gi.trigger(n),triggerAction:n=>gi.triggerAction(n),feedGesture:n=>{gs=!0,fi=!0,Gi=!1,Mn=!1,en=0,bt&&(bt.hidden=!1),O0(n)},feedGestureStatus:n=>{n.type==="lost"&&(Ys(),Jt("\u6325\u6325\u624B\uFF0C\u8BA9\u6211\u770B\u5230\u4F60"))},setGestureSensitivity:n=>{Sn=qo.setSensitivity(n)},getGestureState:()=>({panelOpen:gs,active:fi,pose:ms,chip:Wd,cursorHidden:tn?.hidden??!0,dwell:tn?.style.getPropertyValue("--dwell")||"0"}),isModalOpen:()=>mi,getQuality:()=>ca,enterState:()=>({entered:ri,entering:Vo})});(async()=>(await E0(),Jd()))();window.addEventListener("error",n=>{n.error&&/webgl/i.test(String(n.error.message||""))&&Yd("\u8FD9\u68F5\u6811\u7684\u753B\u9762\u6682\u65F6\u6CA1\u80FD\u4EAE\u8D77\u6765\u3002\u6362\u7528\u6700\u65B0\u7248\u6D4F\u89C8\u5668\u518D\u8BD5\u4E00\u6B21\u3002")});
