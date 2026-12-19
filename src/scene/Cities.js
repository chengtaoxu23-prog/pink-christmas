import {district} from './District.js';
import * as T from 'three';
import {atlas} from './Atlas.js';
import {cityModel} from './CityModel.js';

const common=`
uniform float time,flight,age,town,dpr,exposure;
uniform vec3 accent;
uniform vec2 cursor;
attribute vec3 albedo;
varying vec3 tint;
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
    strength=.91*(1.-smoothstep(.02,.52,flight));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;
const lights=`
  void main(){

    vec3 p=position;
    float seed=hash(p);
    float twinkle=pow(.5+.5*sin(time*2.2+seed*79.),9.);
    float pulse=sequence(p);
    float r=smoothstep(.22*seed,.84+.16*seed,flight);
    float a=seed*62.+r*3.7;
    p+=r*vec3(315.*cos(a),360.*seed+140.*sin(2.*a),280.*sin(a));
    float fly=step(.966,seed)*pulse;
    p+=vec3(45.*sin(time+seed*700.),93.+95.*cos(seed*430.),65.*cos(a))*fly;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    vec4 clip=projectionMatrix*mv;
    float hover=1.-smoothstep(.01,.18,length(clip.xy/clip.w-cursor));
    clip.xy+=.02*hover*vec2(cos(a),sin(a))*clip.w;
    gl_Position=clip;
    float hot=step(.975,seed)*twinkle;
    float gain=clamp(12./max(.01,-mv.z),.6,1.65);
    gl_PointSize=dpr*gain*(1.42+1.22*seed+hot*4.+fly*1.5);
    tint=mix(albedo,accent,.26)*(.97+1.5*twinkle+.48*hover);
    if(cameraPosition.y<0.) {
      gl_PointSize*=.48;
      tint*=.14;
    }
    if(town==3. && p.y<155. && abs(p.x)<69.)tint*=.66+.72*pow(.5+.5*cos(p.y*1.047),4.);
    tint+=mix(vec3(1.,.65,.2),accent,seed)*(.48*pulse+hot+fly*.42);
    if(town==6.)tint+=pulse*(.5+.5*cos(vec3(0.,2.,4.)+p.y*.054+age*3.));
    if(town==5.)tint*=1.+.65*pulse*sin(age*9.+step(0.,p.x)*3.14);
    if(town==3.)tint+=vec3(.6,.68,.14)*fly;
    strength=exposure*(1.-smoothstep(.48,1.,r))*(.28+.68*seed)*mix(1.,.35,r);
  }`;
function material(uniforms,points){
  return new T.ShaderMaterial({
    uniforms,colorWrite:points,side:T.DoubleSide,transparent:points,depthWrite:!points,
    polygonOffset:!points,polygonOffsetFactor:1,polygonOffsetUnits:1,
    blending:points?T.AdditiveBlending:T.NormalBlending,
    vertexShader:common+(points?lights:surface),
    fragmentShader:`uniform float town;varying vec3 tint;varying float strength;void main(){`+(points?
    `vec2 p=gl_PointCoord*2.-1.;gl_FragColor=vec4(tint,exp(-3.2*dot(p,p))*strength);`:
    `if(strength<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))))discard;
      gl_FragColor=vec4(0.);`)+`}`
  })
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
    const drift=Math.max(s.scatter||0,1-(s.progress??1));
    distant.visible=!!id&&drift<1;
    const env=distant.material.uniforms;
    env.clock.value=s.reducedMotion?0:time;
    env.pixel.value=Math.min(2,s.dpr)*Math.min(1.18,s.height/800);
    env.city.value=id;
    if(active)env.accent.value.copy(active.parts[0].uniforms.accent.value);
    env.flight.value=Math.max(drift,(active?.level||0)*.78);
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
        group.visible=drift<1 && (focus?b.n===focus&&!leaving:fade<1.);
        if(focus&&group.visible){
          group.position.set(0,.015,0);group.rotation.y=0;
          group.scale.setScalar(Math.min(5.3/size.y,5.9*Math.min(1,aspect*1.12)/Math.max(size.x,size.z)));

        }
        u.flight.value=Math.max(drift,focus?0:Math.max(fade,bank.level));
        u.age.value=s.cityWish?.id===bank.id&&!s.reducedMotion?time-s.cityWish.start-(s.cityWish.n===b.n?0:.4+.21*i):100;
        u.time.value=s.reducedMotion?0:time;
        const density=[0,1.46,.46,1.55,.74,.73,.21][id]||1;
        u.exposure.value=(focus?1.18:portrait?.37:.94)*(b.n===1?density:.61);
        u.dpr.value=Math.min(2,s.dpr)*(focus?1.52:portrait?.73:1.06);
        u.cursor.value.fromArray(!s.reducedMotion&&s.cityCursor||[5,5])
      }
    }
  }
  return {update}
}
