import * as T from 'three';

// A field of pinpricks and luminous fabric pooled along the feet of the tree.
export function midwinter(s){
 const u={tick:{value:0},phase:{value:0},theme:{value:0},resolution:{value:1}};
 const mat={uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending};
 const carpet=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({...mat,depthTest:false,
 vertexShader:`varying vec2 q;
 void main(){
 q=uv*2.-1.;
 vec4 a=modelViewMatrix*vec4(0.,0.,0.,1.);
 a.xy+=q*vec2(5.4,1.03);
 gl_Position=projectionMatrix*a;
 }`,
 fragmentShader:`varying vec2 q;uniform float theme,tick,phase;
 void main(){
  float x=abs(q.x),y=abs(q.y);
  float glow=exp(-x*3.-y*7.)*.41+exp(-x*x*4.8-y*51.)*.48;
  float z=abs(x-.46);
  glow+=exp(-z*16.-y*12.)*.49;
  float r=length(q*vec2(6.4,1.));
  vec3 c=theme>3.5?vec3(.47,.57,1.2):vec3(.84,.28,.062);
  c*=glow*(.89+.11*sin(tick*1.3+3.*q.x));
  c+=vec3(2.,1.28,.49)*(1.5*exp(-r*13.)+exp(-r*41.)+exp(-x*27.-y*17.));
  c+=vec3(.97,.71,.37)*exp(-y*92.-x*3.);
  gl_FragColor=vec4(c,smoothstep(.43,.94,phase)*(1.-smoothstep(.71,1.,length(q))));
 }`}));
 carpet.frustumCulled=false;carpet.position.y=-.195;carpet.renderOrder=11;s.scene.add(carpet);
 let seed=25;
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const pts=[],phase=[];
 function dot(x,y,z,type,r){pts.push(x,y,z);phase.push(type,r,rnd(),rnd())}
 // Long, curved fibres span the spaces between the bright bands.
 for(let i=0;i<450;i++){
   let a=rnd()*6.283,h0=rnd()*.84,reach=.13+.32*rnd(),j=rnd()*.22;
   if(i%4===0){h0=.75+.1*rnd();reach=.24}
   const r0=2.65*(1-h0)**.93;
   for(let k=0;k<40;k++){
     const h=h0+reach*(k+rnd())/40;
     if(h>1)break;
     const t=(h-h0)/reach;
     const angle=a+t*.62+.05*rnd();
     const r=(1-h)**.95*(2.68-.53*t+j+.11*rnd()-.23*Math.sin(Math.PI*t));
     dot(Math.cos(angle)*r,.62+4.86*h,Math.sin(angle)*r,0,.016+.045*rnd())
   }
 }
 for(let i=0;i<7200;i++){
   let x=rnd()*9.9-4.95,z=(rnd()-.5)*2;
   dot(x,.25+.32*rnd()**5,z,1,.021+.19*rnd()**9)
 }
 // Soft peripheral festive illumination, strung on drooping wires in the warm scene.
 for(const side of [-1,1])for(let j=0;j<4;j++){
   const n=24+Math.floor(16*rnd());
   for(let k=0;k<n;k++){
     const t=(k+rnd()*.07)/n;
     dot(side*(1.05-.86*t),1.04-j*.155+.18*t-.146*Math.sin(t*3.14159),0,2,.032+.019*rnd())
   }
 }
 for(let i=0;i<560;i++){
    let x=(.807+.31*rnd())*(i%2?1:-1),y=rnd()*2-1;
    dot(x,y,0,3,.026+.17*rnd()**5)
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('sp',new T.Float32BufferAttribute(phase,4));
 const lights=new T.Points(g,new T.ShaderMaterial({...mat,
 vertexShader:`attribute vec4 sp;uniform float tick,theme,phase,resolution; varying vec3 light;varying float soft;
 void main(){
  float m=sp.x,u=sp.z,b=sp.w,sz=sp.y;
  vec4 mv=modelViewMatrix*vec4(position,1.);
  float wave=.5+.5*sin(tick*(.5+b)+u*17.);
  float pulse=.26+.74*wave*wave;
  soft=0.;
  float silver=step(3.5,theme);
  float green=step(2.5,theme)*(1.-silver);
  float v=smoothstep(.24,.75,phase);
  if(m<.5){
   v*=smoothstep(.23+.062*position.y,.43+.07*position.y,phase);
   light=mix(vec3(.51,.22,.06),vec3(.42,.49,1.22),silver)*(.21+.56*silver)*pulse*(1.-green);
   mv.x+=.009*cos(tick+position.y*9.+b);
  }else if(m<1.5){
   light=mix(vec3(.42,.33,.54),vec3(.87,.48,.21),b)*pulse;
  }else{
    float w=projectionMatrix[1][1]/projectionMatrix[0][0];
    vec2 xy=position.xy;
    if(m>2.5){soft=1.;xy.x+=.055*cos(tick*.31+u*27.);xy.y+=.023*sin(tick*.23+u*39.);}
    float d=6.;
    mv=vec4(xy*d/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-d,1.);
    light=vec3(1.,.58,.22)*green*(.82+wave*.18)*(m>2.5?.26:2.85);
    if(m<2.5)light*=smoothstep(.11,.67,abs(xy.x))*smoothstep(.49,1.1,w);
    if(m>2.5)light*=smoothstep(.72,1.,abs(xy.x))*smoothstep(-.87,.77,xy.y)*mix(.27,1.,smoothstep(.55,1.,w));
  }
  light*=v;
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(sz*resolution/max(1.,-mv.z),1.,200.);
 }`,
 fragmentShader:`varying vec3 light; varying float soft;
 void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.) discard;
 float k=soft>.5?(.27+.3*exp(-abs(r-.62)*12.))*(1.-smoothstep(.46,.96,r)):exp(-r*5.)+.96*exp(-r*r*62.);
 gl_FragColor=vec4(light*k,1.);}`}));
 lights.frustumCulled=false;lights.renderOrder=13;s.treeGroup.add(lights);
 return (t,p)=>{carpet.visible=p>.43&&!s.cityFocus;lights.visible=p>.24;
  u.tick.value=s.reducedMotion?0:t;u.theme.value=s.theme;u.phase.value=p;u.resolution.value=s.height*s.dpr*.5*s.camera.projectionMatrix.elements[5];
 }
}
