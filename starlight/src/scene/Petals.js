import {starlight} from './Starlight.js';
import * as T from 'three';

// A single continuous density field, plus a winding stream of brighter grains.
export function buildPetals(s) {
  let seed=1225;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const g=new T.BufferGeometry(), xyz=[], seeds=[];
  const needles=[],colors=[];
  const count=s.qualityName==='low'?41000:68500;
  for(let i=0;i<count;i++){
    const ribbon=i<count*.09;
    let h=1-Math.sqrt(1-rnd()), a=rnd()*6.283;
    const jitter=rnd()+rnd()+rnd()-1.5;
    let r=1.95*(1-h)**.9+.025;
    if(ribbon){
      a=21.4*h+.1+jitter*.08;
      h=.025+.93*h+.016*Math.sin(2*a+.6)+.008*Math.sin(a*4)+.066*jitter;
      r=1.98*Math.max(0,1-h)**.9+.43-.31*h+.054*Math.sin(a*4)+.12*(rnd()-.5);
    }else{
      // Alternate whorls of boughs, with paired sprays of frosted needles.
      const tier=Math.floor(h*12), limbs=25-tier, limb=Math.floor(rnd()*limbs);
      a=limb*6.283/limbs+tier*2.4;
      const tip=(tier+.36+.21*Math.sin(a*7+tier)) / 12;
      const reach=rnd()**.39, side=rnd()-.5;
      const length=(1-tip)**.86;
      r=(2.39+.271*Math.sin(a*5+tier))*length*reach+.03;
      h=tip+(.106*(1-reach)-.038*Math.sin(reach*3.14)+.012*jitter)*(.6+.4*length);
      a+=side*(.45-.31*reach)+.034*jitter+.065*Math.sin(4*reach+tier);
      h+=Math.abs(side)*.045*(1-reach)+.009*Math.sin(a*13.);
    }
    if(!ribbon && i%2===0){
      const x=r*Math.cos(a),z=r*Math.sin(a),y=.62+4.7*h;
      const q=.055+.13*Math.abs(jitter);
      needles.push(x*(1-q),y+.11*q*7,z*(1-q),x,y,z);
      const bright=Math.min(1,r/(2.1*(1-h)+.1))**4;
      colors.push(.04,.016,.045,.12+.74*bright,.04+.42*bright,.07+.52*bright);
    }
    xyz.push(r*Math.cos(a),.62+4.7*h,r*Math.sin(a));
    seeds.push(rnd(),rnd(),rnd(),+ribbon);
  }
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  g.setAttribute('seed',new T.Float32BufferAttribute(seeds,4));
  const uniforms={wand:{value:new T.Vector3()},heart:{value:0},wind:{value:0},orbit:{value:0},time:{value:0},p:{value:0},scale:{value:1},theme:{value:0},tint:{value:new T.Color()}};
  // Deep coloured mist absorbs light from the far side. No opaque cone.
  const mistGeo=new T.BufferGeometry();
  mistGeo.setAttribute('position',new T.Float32BufferAttribute(xyz.slice(Math.floor(count*.2)*3,Math.floor(count*.28)*3),3));
  const mist=new T.Points(mistGeo,new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,
    vertexShader:`uniform float scale;void main(){
      vec4 mv=modelViewMatrix*vec4(position*vec3(.93,1.,.93),1.);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=.42*scale/max(1.,-mv.z);
    }`,
    fragmentShader:`uniform float theme,p;void main(){
      vec2 q=gl_PointCoord-.5;
      vec3 c=theme<.5?vec3(.045,.009,.035):theme<1.5?vec3(.018,.014,.044):vec3(.009,.019,.075);
      if(theme>2.5)c=vec3(.004,.028,.034);
      gl_FragColor=vec4(c,exp(-dot(q,q)*18.)*.15*smoothstep(.55,.96,p));
    }`
  }));
  mist.renderOrder=-1;s.treeGroup.add(mist);
  const points=new T.Points(g,new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:T.NormalBlending,
    vertexShader:`
    attribute vec4 seed;
    uniform float time,p,scale,theme,heart,orbit,wind;
    uniform vec3 tint,wand;
    varying vec3 light;
    varying float energy;
    void main(){
      vec3 pos=position;
      float h=pos.y/5.5;
      float delay=.19*seed.z+.41*h;
      float flight=1.-smoothstep(.09+delay*.84,.38+delay*.78,p);
      float angle=atan(pos.z,pos.x)-orbit*seed.w+flight*(8.+seed.y*5.+time*.21);
      float radius=length(pos.xz)+flight*(1.3+seed.x*8.);
      float wave=time*1.7-(h-.13)*25.7;
      float lift=wind*seed.w*(.34+.66*sin(clamp(h,0.,1.)*3.14159));
      radius+=lift*(.36+.16*sin(wave));
      pos.y+=lift*.16*sin(wave+.7);
      pos.xz=radius*vec2(cos(angle),sin(angle));
      pos.y=mix(pos.y,3.+(fract(seed.y*63.)-.5)*10.+sin(time+seed.z*40.),flight);
      float gather=flight*(1.-smoothstep(.19,.66,p));
      pos.y=mix(pos.y,.44+seed.z*.32+.19*sin(angle*2.)+p*1.5,gather);
      pos.xz=mix(pos.xz,vec2(cos(angle),sin(angle))*(2.32+seed.x*.74),gather*.93);
      pos+=.013*sin(time*1.6+pos.zxy*6.+seed.xyz*20.);
      vec4 mv=modelViewMatrix*vec4(pos,1.);
      float a=seed.x*6.283;
      float b=seed.z*6.283;
      float r=.11*(.65+.36*sqrt(seed.y))+.016*cos(b);
      vec2 love=vec2(16.*pow(abs(sin(a)),3.)*sign(sin(a)),13.*cos(a)-5.*cos(2.*a)-2.*cos(3.*a)-cos(4.*a));
      float fit=min(1.,1.36*projectionMatrix[1][1]/projectionMatrix[0][0]);
      vec3 target=vec3(love*r*fit+vec2(.09*sin(b),.25),-11.+.4*sin(b));
      mv.xyz=mix(mv.xyz,target,heart*(.96+.04*seed.z));
      gl_Position=projectionMatrix*mv;
      vec2 delta=gl_Position.xy/gl_Position.w-wand.xy;
      delta.x*=projectionMatrix[1][1]/projectionMatrix[0][0];
      float touch=exp(-dot(delta,delta)*74.)*wand.z;
      gl_Position.xy+=gl_Position.w*(delta+.026*vec2(sin(seed.x*23.),cos(seed.y*17.)))*touch*.92;
      float tw=.5+.5*sin(time*(1.+seed.z*2.)+seed.x*100.);
      float hot=pow(seed.y,12.);
      float size=(.011+.013*seed.x+.009*hot)*(.9+.18*tw);
      gl_PointSize=clamp(size*scale/max(1.,-mv.z),1.35,9.);
      vec3 rose=mix(vec3(.106,.023,.082),vec3(.94,.55,.71),seed.z);
      vec3 gold=mix(vec3(.56,.24,.052),vec3(1.,.86,.52),seed.z);
      float layer=length(position.xz)/max(.16,2.2*(1.-h)+.16);
      vec3 gala=mix(vec3(.27,.34,.92),vec3(.23,.85,1.),smoothstep(.45,.96,layer));
      gala=mix(gala,vec3(1.,.38,.54),smoothstep(.77,.95,seed.z));
      if(theme>1.5)gl_PointSize*=.72+.6*layer+.42*hot;
      light=theme<.5?rose:theme<1.5?gold:gala*gala;
      light=mix(light,vec3(1.,.66,.42),hot*.58+seed.w*.37)*tint;
      if(theme>2.5){
        light=mix(vec3(.002,.055,.063),vec3(.037,.57,.30),seed.z);
        light=mix(light,vec3(.68,.98,.91),smoothstep(.92,1.,seed.z));
        gl_PointSize*=.82;
      }
      if(theme>2.5 && (seed.w>.5||hot>.8))light=mix(vec3(.95,.084,.065),vec3(1.,.78,.34),seed.z);
      light*=.33+.69*smoothstep(.52,1.,layer)+hot*2.7;
      light=mix(light,vec3(1.,.64,.78),.15*heart);
      energy=(.12+.46*tw+hot*1.8)*(.55+.55*seed.w+.3*h);
      energy*=mix(.64-.34*h+.28*seed.w,.85,flight)*(1.-.58*heart);
      if(theme>1.5)energy*=.4+smoothstep(.55,1.,layer);
      if(theme>.5 && theme<1.5)energy*=.74;
      float sweep=exp(-abs(1.-h-(p-.848)*9.)*11.);
      light+=vec3(1.6,.86,.34)*(touch*1.6+sweep)*(.2+seed.z);
      energy+=touch+sweep;
      energy*=mix(.33,1.,smoothstep(.3,2.,-mv.z));
    }`,
    fragmentShader:`
      varying vec3 light;
      varying float energy;
      void main(){
        vec2 q=abs(gl_PointCoord-.5)*2.;
        float d=dot(q,q);
        float a=exp(-d*6.)+.15*exp(-d*2.)+.32*exp(-min(q.x,q.y)*32.-d*4.);
        gl_FragColor=vec4(light*(.5+.52*min(1.,energy)),(1.-smoothstep(.32,.87,d))*(.14+.82*min(1.,energy*2.))*min(1.,a*2.));
      }`
  }));
  points.frustumCulled=false;
  points.renderOrder=3;
  s.treeGroup.add(points);
  const bough=new T.BufferGeometry();
  bough.setAttribute('position',new T.Float32BufferAttribute(needles,3));
  bough.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  const fir=new T.LineSegments(bough,new T.LineBasicMaterial({transparent:true,vertexColors:true,depthWrite:false}));
  fir.renderOrder=1;
  s.treeGroup.add(fir);
  const stars=starlight(s,xyz,rnd);
  return (time,p)=>{
    uniforms.wand.value=s.wand;
    points.visible=p>.012;
    fir.visible=p>.56;
    fir.material.color.set([0xff93ae,0xffce76,0x91bdff,0x55ffba][s.theme||0]);
    fir.material.opacity=.85*T.MathUtils.smoothstep(p,.56,.86);
    mist.visible=p>.55;
    uniforms.heart.value=s.heart||0;
    uniforms.wind.value=s.wind;uniforms.orbit.value=s.orbit||0;uniforms.p.value=p;
    uniforms.time.value=s.reducedMotion?0:time;
    uniforms.theme.value=s.theme||0;
    uniforms.tint.value.copy(s._paletteTint);
    uniforms.scale.value=s.height*s.dpr*.5/Math.tan(T.MathUtils.degToRad(s.camera.fov)*.5);
    stars(uniforms.time.value,p,uniforms.scale.value);
  };
}
