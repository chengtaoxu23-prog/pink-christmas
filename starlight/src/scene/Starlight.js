import * as T from 'three';

// The same star profile is used for the ice crystals, airborne sparks and crown.
export function starlight(s,branches,random){
 const xyz=[],attrs=[];
 function add(x,y,z,type,size){
   xyz.push(x,y,z);attrs.push(type,size,random(),random());
 }
 for(let i=0;i<9500;i++){
   const a=random()*6.283,r=2.08+random()**1.55*5.6;
   add(r*Math.cos(a),.04+random()**5*.28,r*Math.sin(a),0,.021+.16*random()**7);
 }
 for(let i=0;i<1100;i++){
   let j=3*Math.floor(random()*branches.length/3);
   add(branches[j]*1.04,branches[j+1],branches[j+2]*1.04,1,.045+.46*random()**6)
 }
 for(let i=0;i<950;i++){
   const a=random()*6.283,r=random()**.6;
   add(Math.cos(a)*r,Math.sin(a)*r,random(),2,.02+.22*random()**6);
 }
 add(0,5.51,0,3,2.96);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 g.setAttribute('param',new T.Float32BufferAttribute(attrs,4));
 const uniforms={clock:{value:0},phase:{value:0},density:{value:1}};
 const m=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`
 attribute vec4 param;
 uniform float clock,phase,density;
 varying vec3 hue;
 varying float crown;
 void main(){
   float k=param.x,u=param.z,v=param.w;
   vec3 pos=position;
   float pulse=pow(.5+.5*sin(clock*(1.3+u*2.)+v*81.),6.);
   float power=.085+2.07*pulse;
   float size=param.y;
   crown=0.;
   float flash=exp(-pow(abs(phase-.862)*45.,2.));
   if(k<.5){
     float r=length(pos.xz);
     float a=atan(pos.z,pos.x)+clock*.027;
     float ring=1.-smoothstep(.26,.53,phase);
     pos.xz=vec2(cos(a),sin(a))*mix(r,2.9+u*.22,ring);
     pos.y+=ring*(.45+.32*sin(2.*a+clock)+v*.19);
     power*=1.65*smoothstep(.02,.22,phase)*(1.+ring*3.+flash);
   }else if(k<1.5){
     power*=(1.-smoothstep(4.86,5.31,pos.y))*smoothstep(.48+pos.y*.055,.66+pos.y*.05,phase)*(1.+flash*3.);
   }else if(k<2.5){
     float f=clamp((phase-.838-u*.035)*8.,0.,1.);
     pos=vec3(pos.x*8.*f,5.5+(pos.y*6.-3.)*f-2.*f*f,pos.z*10.*f);
     power=2.9*smoothstep(0.,.16,f)*(1.-smoothstep(.49,1.,f));
   }else{
     crown=1.;
     power=(.28+pulse*.095+4.*flash)*smoothstep(.80,.858,phase);
     size*=1.+flash*.54;
   }
   vec4 mv=modelViewMatrix*vec4(pos,1.);
   gl_Position=projectionMatrix*mv;
   gl_PointSize=clamp(size*density/max(1.,-mv.z)*(.7+.3*min(1.,power)),1.,900.);
   hue=mix(vec3(1.,.58,.22),vec3(.69,.82,1.),step(.74,u)*(1.-crown))*power;
 }`,
 fragmentShader:`
 varying vec3 hue;
 varying float crown;
 void main(){
   vec2 p=abs(gl_PointCoord*2.-1.);
   float r=length(p);
   float beams=exp(-min(p.x,p.y)*105.-r*4.)+.43*exp(-abs(p.x-p.y)*81.-r*6.);
   float h=exp(-r*7.)*.55+exp(-r*r*310.)*3.+beams*1.8;
   gl_FragColor=vec4(hue*(h+crown*(.032*exp(-r*4.)+beams*2.65)),1.-smoothstep(.7,1.,r));
 }`});
 const lights=new T.Points(g,m);lights.frustumCulled=false;lights.renderOrder=12;s.treeGroup.add(lights);
 return (t,p,scale)=>{uniforms.clock.value=t;uniforms.phase.value=p;uniforms.density.value=scale;lights.visible=p>.01}
}
