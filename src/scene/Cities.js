import * as T from 'three';
import {atlas} from './Atlas.js';
import {cityModel} from './CityModel.js';

const common=`
uniform float time,flight,age,town,dpr,exposure;
uniform vec3 accent;
uniform vec2 cursor;
attribute vec3 albedo;
varying vec3 tint,local;
varying float strength;
float hash(vec3 p){return fract(sin(dot(p,vec3(45.5,88.1,11.8)))*1475.37);}
float sequence(vec3 p){
  float a=age;
  if(town<1.5)a-=p.y*.006;
  else if(town<2.5)a-=abs(p.x)*.007+.35*sin(p.y*.045);
  else if(town<3.5)a-=(p.x+180.)*.004;
  else if(town<4.5)a-=length(p.xz)*.012;
  else if(town<5.5)a-=step(0.,p.x)*.7+p.y*.003;
  else a-=p.y*.004+sin(p.y*.06+atan(p.x,p.z))*.32;
  return smoothstep(-.16,.32,a)*(1.-smoothstep(.6,2.6,a));
}`;
const surface=`
  void main(){
    local=position;
    vec3 N=normalize(normalMatrix*normal);
    float side=.24+.54*max(0.,dot(N,normalize(vec3(-.62,.72,.45))))+.15*abs(N.z);
    float gold=smoothstep(.64,.98,albedo.r)*smoothstep(.39,.8,albedo.g);
    float pulse=sequence(position);
    tint=albedo*albedo*(side*.36+gold*.14)+vec3(.022,.013,.046);
    tint*=.56+.54*hash(floor(position*1.75));
    tint+=accent*(.024+.14*pulse)+pulse*gold*vec3(.44,.22,.06);
    strength=1.-smoothstep(.02,.57,flight);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;
const lights=`
  void main(){
    local=position;
    vec3 p=position;
    float seed=hash(p);
    float twinkle=pow(.5+.5*sin(time*2.2+seed*79.),9.);
    float pulse=sequence(p);
    float r=smoothstep(.14*seed,1.,flight);
    float a=seed*62.+r*3.7;
    p+=r*vec3(212.*cos(a),260.*seed+90.*sin(2.*a),221.*sin(a));
    float fly=step(.966,seed)*pulse;
    p+=vec3(45.*sin(time+seed*700.),93.+95.*cos(seed*430.),65.*cos(a))*fly;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    vec4 clip=projectionMatrix*mv;
    float hover=1.-smoothstep(.01,.18,length(clip.xy/clip.w-cursor));
    clip.xy+=.02*hover*vec2(cos(a),sin(a))*clip.w;
    gl_Position=clip;
    float hot=step(.975,seed)*twinkle;
    float gain=clamp(12./max(.01,-mv.z),.55,2.);
    gl_PointSize=dpr*gain*(1.18+.92*seed+hot*4.+fly*1.5);
    tint=mix(albedo,accent,.21)*(.56+.86*twinkle+.48*hover);
    tint+=mix(vec3(1.,.65,.2),accent,seed)*(.48*pulse+hot+fly*.42);
    if(town==6.)tint+=pulse*(.5+.5*cos(vec3(0.,2.,4.)+p.y*.054+age*3.));
    if(town==5.)tint*=1.+.65*pulse*sin(age*9.+step(0.,p.x)*3.14);
    if(town==3.)tint+=vec3(.6,.68,.14)*fly;
    strength=exposure*(1.-smoothstep(.48,1.,r))*(.34+.55*seed);
  }`;
function material(uniforms,points){
  return new T.ShaderMaterial({
    uniforms,side:T.DoubleSide,transparent:points,depthWrite:!points,
    polygonOffset:!points,polygonOffsetFactor:1,polygonOffsetUnits:1,
    blending:points?T.AdditiveBlending:T.NormalBlending,
    vertexShader:common+(points?lights:surface),
    fragmentShader:`uniform float town;varying vec3 tint,local;varying float strength;void main(){`+(points?
    `vec2 p=gl_PointCoord*2.-1.;gl_FragColor=vec4(tint,exp(-3.2*dot(p,p))*strength);`:
    `if(strength<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))))discard;
      vec3 wall=tint;
      if((town==1. && local.y<112.)||(town==3. && local.y<150.)){
        float row=floor(local.y/5.);
        vec2 uv=vec2((local.x+local.z)/13.+.5*mod(row,2.),local.y/5.);
        float brick=fract(sin(dot(floor(uv),vec2(331.45,5.87)))*1521.);
        wall*=.7+.55*brick;
        wall*=.58+.42*smoothstep(.0,.12,min(fract(uv.x),fract(uv.y)));
        wall+=vec3(.35,.12,.018)*pow(max(0.,cos(local.x*.145)),7.)*exp(-local.y*.034);
      }
      gl_FragColor=vec4(wall,1.);`)+`}`
  })
}

// A continuous ring of distant windows surrounds the three landmarks.
function district(rand){
  const xyz=[],rgb=[];
  for(let j=0;j<116;j++){
    const a=j*.054165,r=16+rand()*8,h=2+rand()*rand()*5,w=.36+rand()*.65;
    for(let y=.1;y<h;y+=.18)for(let x=-w/2;x<w/2;x+=.13){
      if(rand()<.43)continue;
      const d=r+Math.max(0,x-w*.27)*2;
      xyz.push(Math.sin(a)*d+Math.cos(a)*x,y,Math.cos(a)*d-Math.sin(a)*x);
      rgb.push(...(rand()>.5?[.52,.29,.17]:[.17,.27,.42]))
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  return new T.Points(g,new T.PointsMaterial({size:.066,vertexColors:true,transparent:true,opacity:.68,depthWrite:false,blending:T.AdditiveBlending}))
}

export function skyline(s){
  let state=937,last=0,active=null,old=null;
  function rand(){state=state*16807%2147483647;return state/2147483647}
  const distant=district(rand);
  distant.renderOrder=-8;s.scene.add(distant);
  function build(id,frame){
    const key=id*10+frame;
    state=key*311;
    const accent=new T.Color(atlas[id][1]).convertLinearToSRGB();
    const parts=[];
    const root=new T.Group();s.scene.add(root);
    const order=[frame,frame%3+1,(frame+1)%3+1];
    if(id===1&&frame===1)order.splice(1,2,3,2);
    for(const [i,n] of order.entries()){
      const {mesh,dust,size}=cityModel(id,n,rand);
      const uniforms={accent:{value:accent},time:{value:0},age:{value:100},
        town:{value:id},exposure:{value:1},dpr:{value:1},cursor:{value:new T.Vector2(5,5)},flight:{value:1}};
      const solid=new T.Mesh(mesh,material(uniforms,false));
      const points=new T.Points(dust,material(uniforms,true));
      points.name='City lights';
      points.renderOrder=-7;
      const group=new T.Group();group.add(solid,points);
      group.name=atlas[id][2].split('|')[n-1];
      root.add(group);
      parts.push({n,group,size,uniforms,solid});
    }
    return {key,id,root,parts,level:1,dispose(){
      s.scene.remove(root);
      root.traverse(o=>{if(o.geometry){o.geometry.dispose();o.material.dispose()}})
    }}
  }
  const ray=new T.Raycaster();
  s.cityAt=(x,y)=>{
    if(!active)return null;
    ray.setFromCamera({x,y},s.camera);
    const hit=ray.intersectObjects(active.parts.filter(b=>b.group.visible).map(b=>b.solid),false)[0];
    return hit&&active.parts.find(b=>b.solid===hit.object)?.n
  };
  function update(id,time){
    const dt=Math.max(0,time-last);last=time;
    const frame=s.frame||1, key=id*10+frame;
    if((active?.key||0)!==(id?key:0)){
      old?.dispose();old=active;
      active=id?build(id,frame):null;
    }
    distant.visible=!!id;
    const focus=id&&s.cityFocus;
    const aspect=s.camera.aspect;
    const portrait=aspect<1.2;
    const theta=Math.atan2(s.camera.position.x,s.camera.position.z)-(s.cityYaw||0);
    const yaw=Math.sin(theta),z=Math.cos(theta);
    for(const bank of [old,active]){
      if(!bank)continue;
      const leaving=bank===old;
      bank.root.rotation.y=focus?0:s.cityYaw||0;
      bank.level=s.reducedMotion?Number(leaving):T.MathUtils.clamp(bank.level+dt*(leaving?1.18:-.72),0,1);
      if(leaving&&bank.level===1){bank.dispose();old=null;continue}
      for(const [i,b] of bank.parts.entries()){
        const {group,size,uniforms:u}=b;
        const k=Math.min(1,aspect/1.5);
        const spread=portrait?Math.max(1.96,aspect*4.45):4.9*k;
        const scale=Math.min((i===0?3.45:2.68)/size.y,(i===0?3.38:3.6)/size.x);
        const mobileScale=portrait?Math.min(.85,aspect*.88):Math.min(1,k+.05);
        group.scale.setScalar(scale*mobileScale);
        group.position.set(i===0?-spread:i===1?spread:-7.5,.015,i===2?3.2:portrait?-4.55:-3.65);
        group.rotation.y=i===0?.26:i===1?-.24:1.94;
        const front=group.position.x*yaw+group.position.z*z;
        const fade=T.MathUtils.smoothstep(front,5.95,8.02);
        group.visible=focus?b.n===focus&&!leaving:fade<1.;
        if(focus&&group.visible){
          group.position.set(0,.015,0);group.rotation.y=0;
          group.scale.setScalar(Math.min(5.3/size.y,5.9*Math.min(1,aspect*1.12)/Math.max(size.x,size.z)));

        }
        u.flight.value=focus?0:Math.max(fade,bank.level);
        u.age.value=s.cityWish?.id===bank.id&&!s.reducedMotion?time-s.cityWish.start-(s.cityWish.n===b.n?0:.4+.21*i):100;
        u.time.value=s.reducedMotion?0:time;
        u.exposure.value=portrait&&!focus?.31:1;
        u.dpr.value=Math.min(2,s.dpr)*(focus?1.65:portrait?.56:1.08);
        u.cursor.value.fromArray(!s.reducedMotion&&s.cityCursor||[5,5])
      }
    }
  }
  return {update}
}
