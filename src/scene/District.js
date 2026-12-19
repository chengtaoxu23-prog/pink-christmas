import * as T from 'three';

// Polar coordinates keep the skyline continuous behind the camera too.
export function district(rand){
  const xyz=[],data=[];
  for(const [row,radius,count] of [[0,37,208],[1,23,145],[2,13,105]]){
    const step=2*Math.PI/count;
    for(let j=0;j<count;j++){
      const a=j*step,r=radius+rand()*2,w=r*step*(.6+.32*rand());
      const h=[3.15,2.18,1.17][row]*(.6+rand()**2*1.68+.38*Math.sin(a*9));
      const base=-[7.9,5.1,1.85][row];
      const columns=5+Math.floor(rand()*5),floors=Math.ceil(h/(w*.128));
      const tone=rand(),kind=rand();
      function add(u,y,depth,energy,type=0){
        const x=u*w,z=r+depth;
        xyz.push(Math.sin(a)*z+Math.cos(a)*x,base+y,Math.cos(a)*z-Math.sin(a)*x);
        data.push(energy,rand(),tone,type);
      }
      for(let k=0;k<=floors;k++){
        const y=k*h/floors;
        for(let i=0;i<columns;i++){
          const side=i>columns*.68,edge=i===0||i===columns-1||i===Math.ceil(columns*.68);
          if(!edge&&rand()>.52&&k<floors)continue;
          add(i/columns-.5,y,side?(i/columns-.68)*w:0,
            (edge?1.1:k===floors?1.5:.52+.85*rand())*(side?.55:1),k/floors)
        }
      }
      for(let m=0;m<columns*2;m++)add(m/(columns*2)-.5,h,.01,1.12,1.);
      if(kind>.74)for(let k=0;k<10;k++)add(.04,h+k*.063,0,k===9?3:.65,1.1);
      // Eaves, lamps and strings of light along the riverfront.
      if(row===2){
        for(let i=-14;i<=14;i++){
          const u=i/24;
          add(u,h*.52+w*(.32*Math.exp(-Math.abs(u)*5)+.1*(2*u)**6),-.08,1.4,2);
          add(u,h*.49,-.06,.83,2);
          add(u,rand()*.13,-.3,.56+rand()*.68,3);
          if(i%7===0)add(u,h*.41,-.11,3,2)
        }
      }
    }
  }
  // Mountain contours, lantern strings and transit lines are generated
  // in world space, not painted on the sky, so the far bank has parallax.
  for(let i=0;i<6800;i++){
    const angle=i*2*Math.PI/6800;
    const put=(radius,y,type,value)=>{
      xyz.push(Math.sin(angle)*radius,y,Math.cos(angle)*radius);
      data.push(value,rand(),angle,type);
    };
    const t=angle*14,span=Math.abs(t/(2*Math.PI)%1-.5)*2;
    const ridge=1.52*Math.sin(angle*9)+.6*Math.cos(angle*28)+.32*Math.sin(angle*71);
    for(let k=0;k<3;k++)put(31+k,1.76+ridge-.42*k+rand()*.14,4,.67-.12*k);
    put(14,-1.64+.28*Math.sin(3*angle),5,.45);
    if(i%8===0)put(14,-1.52+.28*Math.sin(3*angle),6,1.3);
    if(i%2===0)put(16,-1.79+1.53*span*span,7,.8);
    if(i%24===0)for(let h=0;h<1.53*span*span;h+=.092)put(16,h-1.8,7,.52);
    if(i%12===0)put(12,-1.54+.17*Math.sin(t)+rand()*.17,8,1.8);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  geo.setAttribute('lamp',new T.Float32BufferAttribute(data,4));
  const uniforms={clock:{value:0},flight:{value:0},pixel:{value:1},city:{value:0},accent:{value:new T.Color()}};
  const mat=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      uniform float clock,flight,pixel,city;
      uniform vec3 accent;
      attribute vec4 lamp;
      varying vec3 color;
      void main(){
        vec3 p=position;
        float radius=length(p.xz);
        float oldTown=float(city==1.||city==3.||city==4.);
        float eaves=step(1.9,lamp.w)*step(lamp.w,2.5);
        float nearBank=1.-smoothstep(15.,17.,radius);
        float trim=oldTown*nearBank*step(.48,lamp.w)*step(lamp.w,1.5);
        if(lamp.w>=4.)trim=0.;
        if(lamp.w==8.)p.y+=.12*sin(clock+lamp.z*15.);
        if(city==1.)p.y-=.9*step(25.,radius);
        if(city==2.&&lamp.w<4.)p.y+=lamp.z*lamp.z*1.4*step(17.,radius);
        if(city==4.)p.y-=.55*step(17.,radius);
        if(city==5.&&lamp.w<4.)p.y+=sin(lamp.z*9.)*.52;
        if(city==6.&&lamp.w<4.)p.y+=lamp.z*1.25;
        float f=smoothstep(.19*lamp.y,1.,flight);
        float a=lamp.y*64.+f*4.;
        p+=vec3(cos(a)*5.,lamp.y*9.,sin(a)*5.)*f;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        float fade=smoothstep(12.,20.,-mv.z);
        float spark=pow(.5+.5*cos(clock*1.6+a),10.);
        float power=(.57+.33*spark)*mix(1.,.63,nearBank)*mix(1.,.68,step(30.,radius));
        vec3 hue=mix(vec3(.32,.59,1.),vec3(1.,.60,.26),step(.51,lamp.z));
        hue=mix(hue,accent,.38);
        if(lamp.w>1.9)hue=mix(accent,vec3(1.,.54,.19),.63);
        if(lamp.w==4.){
          power*=city==1.?1.12:city==4.||city==3.?.55:0.;
          hue=mix(accent,vec3(.5,.62,1.),.46);
        }
        if(lamp.w==5.||lamp.w==6.){
          float train=smoothstep(.964,1.,cos(lamp.z*6.-clock*1.5));
          power*=city==5.?.64+2.1*train:.64;
          hue=mix(accent,vec3(1.,.79,.39),train);
        }
        if(lamp.w==7.)power*=city==6.||city==2.?1.12:0.;
        if(lamp.w==8.){
          power*=oldTown;
          hue=city==4.?vec3(.46,1.,.85):vec3(1.,.34,.07);
        }
        if(cameraPosition.y<0.)power*=.12;
        color=hue*lamp.x*power*fade*(1.-trim)*(1.-eaves*(1.-oldTown))*(1.-f);
        gl_PointSize=pixel*(2.05+.26*nearBank+step(7.9,lamp.w)*2.+step(1.7,lamp.x)*2.5+spark*.77);
      }`,
    fragmentShader:`varying vec3 color;void main(){
      vec2 d=gl_PointCoord*2.-1.;
      gl_FragColor=vec4(color,exp(-3.*dot(d,d)));
    }`});
  const points=new T.Points(geo,mat);
  points.renderOrder=-8;
  return points
}
