import * as T from 'three';

// Camera-facing diffraction patterns with linear HDR falloff. The light is independent of the post-processing tier.
export function optics(s){
 let seed=9312;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const geo=new T.BufferGeometry(),pos=[],attr=[];
 function light(x,y,z,k,r){pos.push(x,y,z);attr.push(k,r,rand(),rand())}
 // Facets on overlapping conical boughs. Their radial curl is continuous within each whorl.
 for(let i=0;i<7600;i++){
   const h=1-Math.sqrt(rand()), a=rand()*6.283, shelf=Math.floor(h*11);
   const branch=a+.14*Math.cos(9*a+shelf);
   const edge=(shelf+.19*Math.sin(6*branch+shelf)+.27*rand())/11;
   const q=rand()**.55;
   const r=(2.51+.18*Math.sin(13*branch+shelf))*(1-edge)**.92*q;
   const y=.57+4.74*edge+.76*(1-q)+.08*rand();
   if(y<5.37)light(Math.sin(a)*r,y,Math.cos(a)*r,i%13===0?1:0,.027+.09*rand()**4)
 }
 for(let i=0;i<13800;i++){
  const a=rand()*6.283, r=.14+rand()**.55*5.9;
  light(r*Math.cos(a),.024+rand()**7*.21,Math.sin(a)*r,2,.024+.15*rand()**9)
 }
 for(let i=0;i<16000;i++){
  // The lower turns cover more distance, so sample them more densely.
  const h=1-Math.sqrt(1-rand()),a=21.4*h+1.18+rand()*.066;
  const j=(rand()+rand()+rand()-1.5),r=(2.76+.32*j)*(1-h)**.91+.055;
  light(Math.sin(a)*r,.5+4.9*h+.35*j*(1-h*.8),Math.cos(a)*r,3,.024+.11*rand()**7)
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('prism',new T.Float32BufferAttribute(attr,4));
 const un={time:{value:0},p:{value:0},size:{value:1},theme:{value:0},turn:{value:0},tap:{value:new T.Vector3()},flash:{value:0}};
 const additive={transparent:true,blending:T.AdditiveBlending,depthWrite:false,uniforms:un};
 const dust=new T.Points(geo,new T.ShaderMaterial({...additive,
 vertexShader:`attribute vec4 prism;uniform float time,p,size,theme,turn;uniform vec3 tap;varying vec3 tint;varying vec2 ray;
 void main(){
  float k=prism.x,u=prism.z,v=prism.w;
  vec3 x=position;
  float h=x.y/5.5;
  float gold=step(.5,theme)*step(theme,1.5)+step(2.5,theme)*step(theme,3.5);
  float silver=step(3.5,theme);
  float green=step(2.5,theme)*step(theme,3.5);
  float phase=6.283*u+time*(.66+1.1*v);
  float flick=pow(.5+.5*sin(phase),9.);
  float lit=smoothstep(.29+h*.36,.55+h*.29,p);
  float r=prism.y;
  float power=.22+1.21*flick;
  ray=vec2(0.,u);
  vec3 pale=mix(vec3(.58,.68,1.),vec3(1.,.54,.21),step(.46,v));
  if(k==0.){
    power*=.52+.57*v;
    if(v>.94)r*=1.92;
  }else if(k==1.){
    r=.27+.87*pow(v,2.);power=(.075+1.67*flick)*(.47+.56*v);
    ray.x=1.;
  }else if(k==2.){
    lit=smoothstep(.31,.72,p);
    power*=(.125+1.84*exp(-abs(length(x.xz)-2.77)*2.8))*(.3+u);
    if(v>.97){r*=3.;ray.x=1.;}
  }else{
    float a=turn+.09*sin(phase)*.35;
    x.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*x.xz;
    power*=(.23+1.18*silver)*(1.-green*.72);
    pale=mix(vec3(1.,.39,.29),vec3(.49,.53,1.),silver);
    if(v>.991){r*=5.;ray.x=1.;}
  }
  vec4 mv=modelViewMatrix*vec4(x,1.);gl_Position=projectionMatrix*mv;
  vec2 d=gl_Position.xy/gl_Position.w-tap.xy;
  float hand=exp(-dot(d,d)*40.)*tap.z;gl_Position.xy+=d*gl_Position.w*hand;
  float deep=smoothstep(-1.,1.,(modelViewMatrix*vec4(x,0.)).z);
  power*=k==2.?1.:mix(.14,1.,deep);
  tint=mix(pale,vec3(1.,.52+.36*u,.17+.4*u),gold*.92)*lit*power*(1.+hand*3.);
  gl_PointSize=clamp(r*size/max(1.,-mv.z),1.4,360.);
 }`,
 fragmentShader:`varying vec3 tint;varying vec2 ray;
 void main(){
 vec2 q=gl_PointCoord*2.-1.;
 float l=length(q);
 if(l>1.)discard;
 float c=exp(-l*l*16.)+.16*exp(-4.*l);
 if(ray.x>.5){
  float a=ray.y*.56-.28;vec2 v=abs(mat2(cos(a),sin(a),-sin(a),cos(a))*q);
  float beam=exp(-min(v.x,v.y)*125.-l*4.)+.46*exp(-abs(v.x-v.y)*123.-l*6.);
  c=exp(-l*l*650.)*5.+beam*2.15+.92*exp(-l*12.)+.09*exp(-l*4.);
 }
 gl_FragColor=vec4(tint*c,1.-smoothstep(.8,1.,l));}`}));
 dust.renderOrder=10;s.treeGroup.add(dust);
 // Strands of light with an emissive central seam, broad spectral skirts and silk filaments.
 const vertices=[],uv=[],indices=[];
 for(let i=0;i<=700;i++){
   const t=i/700,a=t*21.4+1.21,r=2.76*(1-t)**.91+.055;
   for(let j=0;j<=10;j++){
    const q=j/5-1,R=r+q*(.22-.18*t);
    vertices.push(Math.sin(a)*R,.5+4.9*t+q*(.52-.34*t),Math.cos(a)*R);uv.push(t,q);
    let l=i*11+j;if(i&&j)indices.push(l-12,l-11,l,l-12,l,l-1)
   }
 }
 const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(vertices,3));bg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));bg.setIndex(indices);
 const silk=new T.Mesh(bg,new T.ShaderMaterial({...additive,side:T.DoubleSide,forceSinglePass:true,
 vertexShader:`varying vec2 f; varying float light;uniform float turn,time;uniform vec3 tap;
 void main(){f=uv;float a=turn;vec3 x=position;
 x.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*x.xz;
 float z=(modelViewMatrix*vec4(x,0.)).z;
 light=mix(.12,1.,smoothstep(-.22,.47,z));
 gl_Position=projectionMatrix*modelViewMatrix*vec4(x,1.);
 vec2 d=gl_Position.xy/gl_Position.w-tap.xy;
 gl_Position.xy+=d*gl_Position.w*tap.z*exp(-dot(d,d)*40.);
 }`,
 fragmentShader:`varying vec2 f;varying float light;uniform float time,p,theme;
 void main(){
 float u=f.x,x=f.y,t=time*.45,edge=smoothstep(.0,.033,u)*(1.-smoothstep(.94,1.,u));
 float v=x+.085*sin(24.*u+t)+.043*sin(u*53.-t*2.);
 float pulse=pow(.5+.5*sin(44.*u-t*3.5),7.);
 float thread=0.;
 for(int i=0;i<6;i++){
 float k=float(i);float d=v+.21*sin(k*6.7+u*(32.+k)+t)+.067*sin(u*82.+k+t);
 thread+=exp(-abs(d)*81.);
 }
 float fade=light*edge*smoothstep(.27+.41*u,.42+.4*u,p);
 vec3 base=theme>3.5?vec3(.28,.34,1.3):theme>2.5?vec3(.83,.032,.008):theme>.5?vec3(.92,.52,.18):vec3(.94,.30,.35);
 vec3 hot=theme>3.5?vec3(.96,.89,1.):vec3(1.,.68,.33);
 vec3 c=base*(.41*exp(-abs(v)*3.4)+.14*thread)+hot*(.17*thread+1.4*exp(-abs(v)*38.));
 if(theme>2.5&&theme<3.5)c=base*.46*exp(-abs(v)*10.)+hot*(.063*thread+.72*exp(-abs(abs(v)-.14)*72.));
 gl_FragColor=vec4(c*fade*(.75+1.33*pulse),1.-smoothstep(.7,1.,abs(x)));
 }`}));
 silk.renderOrder=9;s.treeGroup.add(silk);
 // The coronet is an optical element, so it faces the lens from every camera position.
 const crown=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({...additive,depthTest:false,
 vertexShader:`varying vec2 q;
 void main(){q=uv*2.-1.;vec4 v=modelViewMatrix*vec4(0.,0.,0.,1.);v.xy+=q*1.35;gl_Position=projectionMatrix*v;}`,
 fragmentShader:`varying vec2 q;uniform float time,p,theme,flash;
 void main(){
 float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x);
 float t=time*.018;
 float majorRay=pow(abs(cos(4.*(a-.16-t))),138.);
 float minor=pow(abs(cos(8.*(a-.16-t))),370.);
 float rays=majorRay*exp(-r*4.4)+.33*minor*exp(-r*5.);
 float glow=exp(-r*8.)*.44+exp(-r*22.)*3.;
 float caustic=exp(-abs(r-.125)*160.)*(.64+.34*sin(a*11.+time));
 vec3 col=vec3(1.,.72,.39)*(glow*.61+1.15*rays);
 if(theme>3.5)col+=vec3(.47,.55,1.)*(caustic*4.1+glow*.41+exp(-r*r*520.)*2.);
 else col*=.48;
 col+=vec3(.94,.68,.36)*.56*exp(-abs(q.y)*174.-r*3.);
 gl_FragColor=vec4(col*(1.+flash*1.4),smoothstep(.78,.86,p)*(1.-smoothstep(.64,.99,r)));
 }`}));
 crown.position.y=5.51;crown.renderOrder=18;crown.frustumCulled=false;s.treeGroup.add(crown);
 return(t,p)=>{
  un.time.value=s.reducedMotion?0:t;un.theme.value=s.theme||0;un.p.value=p;
  un.size.value=s.height*s.dpr*.5*s.camera.projectionMatrix.elements[5];un.turn.value=1.06-(s.orbit||0)*.108;un.tap.value=s.wand;un.flash.value=s._crownFlash;
  dust.visible=silk.visible=p>.29;crown.visible=p>.78;
 }
}
