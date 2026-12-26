import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const smooth=T.MathUtils.smoothstep, TAU=Math.PI*2;
export function solstice(s){
 let seed=73;
 const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const housings=[],glints=[],colors=[],glass=[];
 function shape(geo,x,y,z,c,yaw=0){
   geo.rotateY(yaw).translate(x,y,z);
   const arr=[],col=new T.Color(c);
   for(let i=0;i<geo.attributes.position.count;i++)arr.push(col.r,col.g,col.b);
   geo.setAttribute('color',new T.Float32BufferAttribute(arr,3));housings.push(geo.index?geo.toNonIndexed():geo)
 }
 function spark(x,y,z,tone,size){glints.push(x,y,z);colors.push(...tone);glass.push(size,rng())}
 // Snowy hamlets along the distant bank, with light reflected in the ice.
 for(let i=0;i<146;i++){
  const a=i*TAU/146,r=16.5+rng()*3.8,x=r*Math.sin(a),z=r*Math.cos(a),w=.33+rng()*.71,h=.32+.75*rng(),b=rng()*.18;
  shape(new T.BoxGeometry(w,h+.6,w*.78),x,h/2+b-.3,z,0x17172c,a);
  for(const sign of [-1,1]){
   shape(new T.BoxGeometry(w*.76,.07,w*.92).rotateZ(-sign*.72),x+sign*w*.26*Math.cos(a),h+b+w*.19,z-sign*w*.26*Math.sin(a),0x6a6a82,a);
  }
  if(i%13===0){
    shape(new T.BoxGeometry(.25,1.25,.26),x,h+b+.5,z,0x322336,a);
    shape(new T.ConeGeometry(.255,1,4),x,h+b+1.6,z,0x69738e,a);
    spark(x,h+b+2.12,z,[2,1,.42],.32)
  }
  for(let j=-1;j<=1;j++){
   const X=x+j*w*.26*Math.cos(a)-w*.41*Math.sin(a),Z=z-j*w*.26*Math.sin(a)-w*.41*Math.cos(a);
   if(rng()>.14)spark(X,b+h*.53,Z,[3.12,1.22,.39],.15+rng()*.14);
   for(let m=0;m<5;m++)spark(X,.025,Z-(.3+rng()*2)*Math.cos(a),[.84,.34,.08],rng()*.22)
  }
  const p=a+.056,px=Math.sin(p)*(r-1.2),pz=Math.cos(p)*(r-1.2),ht=.82+rng()**2*1.9;
  for(let j=0;j<3;j++){
    const rad=(.23-.04*j)*ht;
    shape(new T.ConeGeometry(rad,.56*ht,7),px,(.24+.22*j)*ht,pz,0x101a2a);
    shape(new T.ConeGeometry(rad*.88,.49*ht,7),px,(.3+.22*j)*ht,pz,0x32395e)
  }
 }
 // Nested swags of warm bulbs between the homes along the water.
 for(let i=0;i<1800;i++){
   const a=i*TAU/1800,r=14.85+.45*Math.sin(27*a),y=.24+.13*(1+Math.cos(33*a))+.13*rng();
   spark(r*Math.sin(a),y,r*Math.cos(a),[2.65,1.08,.18],.045+.128*rng()**3)
   for(let l=0;l<4;l++){
    const phi=a+.034*rng(),j=r+rng()*3;
    spark(j*Math.sin(phi),rng()**2*2.1+.3,j*Math.cos(phi),l%3?[1.8,.62,.18]:[.78,.86,1.1],.045+.112*rng()**4)
   }
 }
 const village=new T.Mesh(mergeGeometries(housings),new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.55,depthWrite:false}));
 village.scale.set(1,.48,1);
 village.position.y=-.06;
 s.scene.add(village);
 // A suspended garland droops between twigs rather than lying on a cone.
 const cord=[],lamps=[],beads=[];
 for(let loop=0;loop<10;loop++){
  const h=.048+loop*.093;
  for(let k=0;k<225;k++){
   const a=k*TAU/225+loop*1.27,r=(2.19+.11*Math.sin(6*a+loop))*(1-h)**.87+.028;
   const y=.62+4.7*h+.128*Math.cos(5*a+loop*.81)+.041*Math.sin(11*a+loop);
   const x=r*Math.cos(a),z=r*Math.sin(a);
   cord.push(x,y,z);
   if(k%4===0){lamps.push(x,y,z);beads.push(rng(),rng())}
  }
 }
 function jewels(parent,pos,attr,tones,bank){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('rand',new T.Float32BufferAttribute(attr,2));
  if(bank)g.setAttribute('tone',new T.Float32BufferAttribute(tones,3));
  const material=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{level:{value:1},t:{value:0},p:{value:0},scale:{value:0},wand:{value:new T.Vector3(9,9,0)}},
  vertexShader:`attribute vec2 rand; ${bank?'attribute vec3 tone;':''}
  uniform float p,t,scale,level;uniform vec3 wand; varying vec3 col;
  void main(){
    vec4 mv=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*mv;
    float v=.5+.5*sin(rand.y*71.+t*(.89+.65*rand.x));
    float h=position.y/5.6;
    float nearHand=exp(-38.*length(gl_Position.xy/gl_Position.w-wand.xy))*wand.z;
    float wave=exp(-abs((1.-h)-(p-.847)*9.)*8.);
    ${bank?'col=tone*(.62+.38*v)*level;gl_PointSize=rand.x*scale/max(1.,-mv.z);':`
    float lit=smoothstep(.49+.21*h,.61+.19*h,p);
    col=mix(vec3(1.85,.63,.165),vec3(2.,1.55,.91),rand.x)*(.27+.72*v+1.23*wave+nearHand*5.)*lit;
    gl_PointSize=(.081+.109*rand.y+.148*wave+.27*nearHand)*scale/max(1.,-mv.z);`}
  }`,
  fragmentShader:`varying vec3 col;void main(){
   vec2 q=gl_PointCoord-.5;float r=length(q);
   float b=exp(-r*10.)*.51+exp(-r*r*280.)*1.86+.095*exp(-r*5.);
   gl_FragColor=vec4(col*b,1.-smoothstep(.33,.5,r));
  }`});
  const m=new T.Points(g,material);m.renderOrder=6;parent.add(m);return m
 }
 const windows=jewels(s.scene,glints,glass,colors,true),fairy=jewels(s.treeGroup,lamps,beads,null,false);
 windows.scale.copy(village.scale);windows.position.copy(village.position);
 const gem=new T.OctahedronGeometry(1,0),ice=new T.InstancedMesh(gem,new T.MeshPhysicalMaterial({color:0xffe3cf,metalness:.48,roughness:.12,clearcoat:1}),lamps.length/3);
 const temp=new T.Object3D();
 for(let j=0;j<lamps.length;j+=3){
  temp.position.fromArray(lamps,j);temp.rotation.set(rng(),rng(),rng());temp.scale.set(.017,.036,.017);temp.updateMatrix();ice.setMatrixAt(j/3,temp.matrix)
 }
 s.treeGroup.add(ice);
 // Camera-space flight path, with an actual 3D stream of embers.
 const lens=new T.Group();s.scene.add(lens);
 const trail=new T.BufferGeometry(),points=new Float32Array(420*3);
 trail.setAttribute('position',new T.BufferAttribute(points,3));
 const comet=new T.Points(trail,new T.PointsMaterial({size:.021,color:0xffdda2,transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending}));
 comet.frustumCulled=false;comet.renderOrder=14;lens.add(comet);
 const star=new T.Mesh(new T.OctahedronGeometry(.069),new T.MeshBasicMaterial({color:new T.Color(5,3,1.2),depthTest:false,transparent:true}));
 star.renderOrder=15;lens.add(star);
 const sprite=document.createElement('canvas');sprite.width=sprite.height=256;
 const ctx=sprite.getContext('2d'),gradient=ctx.createRadialGradient(128,128,0,128,128,128);
 for(const [r,color] of [[0,'#fff'],[.045,'#fff9d8'],[.14,'#ffd387aa'],[.42,'#ffaa392c'],[1,'#ff881100']])gradient.addColorStop(r,color);
 ctx.fillStyle=gradient;ctx.fillRect(0,0,256,256);
 ctx.translate(128,128);ctx.fillStyle='#fff4ce';
 for(let j=0;j<8;j++){
  ctx.beginPath();ctx.moveTo(-2,0);ctx.lineTo(0,j%2?64:126);ctx.lineTo(2,0);ctx.fill();ctx.rotate(Math.PI/4)
 }
 const glow=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(sprite),blending:T.AdditiveBlending,transparent:true,depthTest:false,depthWrite:false}));
 glow.renderOrder=16;glow.scale.setScalar(.91);lens.add(glow);
 const gifts=[],geo=new T.BoxGeometry(1,1,1);
 const gold=new T.MeshStandardMaterial({color:0xffd394,metalness:.63,roughness:.23});
 for(let i=0;i<32;i++){
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:[0x931334,0x385760,0xf3a5b0,0x4b3755][i%4],roughness:.33,metalness:.21}));
  for(let a=0;a<2;a++){const band=new T.Mesh(geo,gold);band.scale.set(a?.136:1.025,1.035,a?1.025:.136);m.add(band)}
  m.userData={a:i*2.4,c:rng(),q:rng()};gifts.push(m);lens.add(m)
 }
 const v=new T.Vector3(),origin=new T.Vector2(0,-.38);
 function path(u,out){
  const a=u*8.9,depth=4.5-1.6*Math.sin(u*3.14),r=depth/ s.camera.projectionMatrix.elements[5];
  const x=origin.x*(1-u)+.61*Math.sin(a)*Math.sin(u*Math.PI),y=origin.y*(1-u)+.56*Math.sin(5.3*u)*Math.sin(2.72*u);
  return out.set(x*r*Math.min(1.35,s.camera.aspect),y*r,-depth)
 }
 s.startPoint=origin;
 s.wand=new T.Vector3(5,5,0);
 let last=0;
 return (t,p)=>{
   const u=s.reducedMotion?0:t;
   const brightness=(s.theme===3?1:1-smooth(s.film||0,.42,.69))*smooth(s.film||0,0,.15);
   village.visible=windows.visible=!s.city&&!s.cityFocus&&brightness>0;
   windows.material.uniforms.level.value=brightness;
   village.material.opacity=brightness*(.75-.50*smooth(s.film||0,.4,.86));
   fairy.visible=p>.49&&s.theme!==4;ice.visible=p>.78&&s.theme!==4;
   for(const m of [fairy,windows]){
     const un=m.material.uniforms;un.p.value=p;un.t.value=u;un.wand.value=s.wand;un.scale.value=s.height*s.dpr*.5*s.camera.projectionMatrix.elements[5]
   }
   s.wand.z*=Math.exp(-3.7*Math.min(.05,t-last));last=t;
   const travel=s.journey||0, fly=s.film??0;
   const f=travel||fly/.294;
   lens.position.copy(s.camera.position);lens.quaternion.copy(s.camera.quaternion);
   const active=f>0&&f<1&&!s.reducedMotion;
   star.visible=glow.visible=comet.visible=active;
   if(active){
     path(f,star.position);glow.position.copy(star.position);
     const alpha=smooth(f,0,.085)*(1-smooth(f,.83,1));
     star.rotation.y=t*5;star.material.opacity=glow.material.opacity=alpha;comet.material.opacity=alpha*.68;
     for(let i=0;i<420;i++){
       const k=i/420;path(Math.max(0,f-k*.2),v);
       v.x+=k*.066*Math.sin(i*3+t*6);v.y+=k*.064*Math.cos(i*13+t*7);v.z+=k*.13*Math.sin(i);
       v.toArray(points,i*3)
     }
     trail.attributes.position.needsUpdate=true;
   }
   for(const m of gifts){
    const {a,c,q}=m.userData,d=(fly-.746-.035*q)/.167;
    m.visible=!s.reducedMotion&&d>0&&d<1;
    if(!m.visible)continue;
    const z=9-8.1*d,r=.42+3.88*d;
    m.position.set(r*Math.cos(a)*Math.min(1.44,s.camera.aspect)*(.77+c),2.65-2.9*d+Math.sin(a)*r*.86,-z);
    m.rotation.set(a+d*4,c+d*5,d*4);m.scale.setScalar((.064+c*.091)*smooth(d,0,.18)*(1-smooth(d,.73,1)))
   }
 }
}
